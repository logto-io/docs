import fs from 'node:fs/promises';
import path from 'node:path';

import { type BlogContent } from '@docusaurus/plugin-content-blog';
import { type LoadedContent } from '@docusaurus/plugin-content-docs';
import {
  type SidebarItem,
  type Sidebars,
} from '@docusaurus/plugin-content-docs/src/sidebars/types.js';
import { type PluginConfig } from '@docusaurus/types';
import { cond, type Optional } from '@silverhand/essentials';

import {
  computeOgHash,
  getOgImageDescription,
  getSidebarCustomDescription,
  normalizeOgDocKey,
  ogManifestFilename,
  ogPluginName,
  type OgHashMap,
  type OgManifest,
  type OgManifestEntry,
} from '../../src/utils/og';

const collectCategoryDocIds = (items: readonly SidebarItem[]): string[] =>
  items.flatMap((item) => {
    if (item.type === 'doc') {
      return [item.id];
    }

    if (item.type === 'category') {
      const linkDocId = item.link?.type === 'doc' ? [item.link.id] : [];
      return [...linkDocId, ...collectCategoryDocIds(item.items)];
    }

    return [];
  });

const readNavbarTranslations = async (
  localizationDir: string
): Promise<Readonly<Record<string, string>>> => {
  try {
    const raw = await fs.readFile(
      path.join(localizationDir, 'docusaurus-theme-classic/navbar.json'),
      'utf8'
    );
    // eslint-disable-next-line no-restricted-syntax
    const parsed = JSON.parse(raw) as Record<string, { message?: string }>;
    return Object.fromEntries(
      Object.entries(parsed).flatMap(([key, value]) =>
        typeof value.message === 'string' ? [[key, value.message] as const] : []
      )
    );
  } catch {
    return {};
  }
};

const buildDocCategoryMap = (
  sidebars: Sidebars | undefined,
  navbarTranslations: Readonly<Record<string, string>>
): ReadonlyMap<string, string> => {
  const docsSidebarItems = sidebars?.docsSidebar ?? [];
  const docsEntries = docsSidebarItems.flatMap((item): Array<readonly [string, string]> => {
    if (item.type !== 'category') {
      return [];
    }

    const linkDocId = item.link?.type === 'doc' ? [item.link.id] : [];
    const docIds = [...linkDocId, ...collectCategoryDocIds(item.items)];
    return docIds.map((docId) => [docId, item.label] as const);
  });

  const sidebarLabels: Readonly<Record<string, string>> = {
    quickStartSidebar: navbarTranslations['item.label.Quick starts'] ?? 'Quick starts',
    integrationsSidebar: navbarTranslations['item.label.Integrations'] ?? 'Integrations',
    apiProtectionSidebar: navbarTranslations['item.label.API protection'] ?? 'API protection',
  };

  const dedicatedSidebarEntries = Object.entries(sidebarLabels).flatMap(
    ([sidebarName, label]): Array<readonly [string, string]> => {
      const items = sidebars?.[sidebarName] ?? [];
      return collectCategoryDocIds(items).map((docId) => [docId, label] as const);
    }
  );

  return new Map([...docsEntries, ...dedicatedSidebarEntries]);
};

const blogPluginCategoryLabels: Readonly<Record<string, string>> = {
  tutorial: 'Build X with Y',
  terms: 'Terms',
  about: 'About',
};

const resolveDistinctCategory = (category: string | undefined, title: string): string | undefined =>
  cond(category && category.trim().toLowerCase() !== title.trim().toLowerCase() && category.trim());

const createManifestEntry = ({
  locale,
  permalink,
  title,
  description,
  category,
}: {
  locale: string;
  permalink: string;
  title: string;
  description: string;
  category?: string;
}): readonly [string, OgManifestEntry] => {
  const docKey = normalizeOgDocKey(permalink);
  const distinctCategory = resolveDistinctCategory(category, title);

  return [
    docKey,
    {
      title: title.trim(),
      description,
      ...(distinctCategory ? { category: distinctCategory } : {}),
      locale,
      hash: computeOgHash({
        locale,
        permalink,
        title,
        description,
        category: distinctCategory,
      }),
    },
  ] as const;
};

const ogManifestGenerator: PluginConfig = (context) => {
  const {
    outDir,
    localizationDir,
    i18n: { currentLocale },
  } = context;

  const buildManifestFromAllContent = async (
    allContent: Readonly<Record<string, Record<string, unknown> | undefined>>
  ): Promise<OgManifest> => {
    const navbarTranslations = await readNavbarTranslations(localizationDir);
    // eslint-disable-next-line no-restricted-syntax
    const docsPlugin = allContent['docusaurus-plugin-content-docs']
      ?.default as Optional<LoadedContent>;
    const loadedVersion = docsPlugin?.loadedVersions[0];
    const categoryMap = buildDocCategoryMap(loadedVersion?.sidebars, navbarTranslations);

    const docEntries = (loadedVersion?.docs ?? [])
      .filter((doc) => doc.id !== '_dummy')
      .map((doc) => {
        const fallbackDescription = getSidebarCustomDescription(doc.frontMatter);
        const description = getOgImageDescription(doc.description, fallbackDescription);
        const sidebarCategory =
          categoryMap.get(doc.id) ??
          (doc.sidebar === 'quickStartSidebar'
            ? (navbarTranslations['item.label.Quick starts'] ?? 'Quick starts')
            : undefined);

        return createManifestEntry({
          locale: currentLocale,
          permalink: doc.permalink,
          title: doc.title,
          description,
          category: sidebarCategory,
        });
      });

    const blogPlugins = allContent['docusaurus-plugin-content-blog'] ?? {};
    const blogEntries = Object.entries(blogPlugins).flatMap(([pluginId, pluginContent]) => {
      // eslint-disable-next-line no-restricted-syntax
      const blogContent = pluginContent as Optional<BlogContent>;
      const category = blogPluginCategoryLabels[pluginId];

      return (blogContent?.blogPosts ?? []).map(({ metadata }) => {
        const title = metadata.frontMatter.title_meta ?? metadata.title;
        const description = getOgImageDescription(metadata.description);

        return createManifestEntry({
          locale: currentLocale,
          permalink: metadata.permalink,
          title,
          description,
          category,
        });
      });
    });

    return Object.fromEntries([...docEntries, ...blogEntries]);
  };

  // Store derived manifest per plugin lifecycle instance via Map keyed by outDir (no `let` mutation)
  const manifestStore = new Map<string, OgManifest>();

  return {
    name: ogPluginName,
    async allContentLoaded({ allContent, actions }) {
      const manifest = await buildManifestFromAllContent(allContent);
      manifestStore.set(outDir, manifest);

      const hashMap: OgHashMap = Object.fromEntries(
        Object.entries(manifest).map(([docKey, entry]) => [docKey, entry.hash])
      );
      actions.setGlobalData(hashMap);
    },
    async postBuild() {
      const manifest = manifestStore.get(outDir);

      if (!manifest) {
        return;
      }

      await fs.mkdir(outDir, { recursive: true });
      const outputPath = path.join(outDir, ogManifestFilename);
      await fs.writeFile(outputPath, JSON.stringify(manifest));
      console.log(
        `Generated ${ogManifestFilename} for locale "${currentLocale}" (${Object.keys(manifest).length} entries)`
      );
    },
  };
};

export default ogManifestGenerator;
