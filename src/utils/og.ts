import { condString } from '@silverhand/essentials';

export const ogImageWidth = 1200;
export const ogImageHeight = 630;
export const ogTemplateVersion = 'v1';
export const ogManifestFilename = 'og-manifest.json';
export const ogPluginName = 'og-manifest-generator';

export type OgManifestEntry = {
  readonly title: string;
  readonly description: string;
  readonly category?: string;
  readonly locale: string;
  readonly hash: string;
};

export type OgManifest = Record<string, OgManifestEntry>;
export type OgHashMap = Readonly<Record<string, string>>;

/**
 * Safely read a precomputed hash from Docusaurus `usePluginData(ogPluginName)` without unsafe casts.
 */
export const getPrecomputedOgHash = (
  pluginData: unknown,
  permalink: string
): string | undefined => {
  if (typeof pluginData !== 'object' || pluginData === null) {
    return undefined;
  }

  const docKey = normalizeOgDocKey(permalink);
  const value: unknown = Reflect.get(pluginData, docKey);
  return typeof value === 'string' ? value : undefined;
};

const commentArtifactPattern = /^(?:{\/\*|{\/\s*truncate|<!--)/i;
const trailingBackslashPattern = /\s*\\+\s*$/;

const normalizeWhitespace = (value: string): string => value.replaceAll(/\s+/g, ' ').trim();

/**
 * Normalize a route permalink (e.g. `/ja/introduction/`) into a stable manifest key
 * (`_ja_introduction`). Root `/` maps to `_index`.
 */
export const normalizeOgDocKey = (permalink: string): string => {
  const cleanPath = (permalink.split(/[#?]/)[0] ?? permalink).replace(/\/+$/, '');

  if (!cleanPath) {
    return '_index';
  }

  return cleanPath.startsWith('/')
    ? cleanPath.replaceAll('/', '_')
    : `_${cleanPath.replaceAll('/', '_')}`;
};

/**
 * Extract `sidebar_custom_props.description` from doc front matter when present.
 */
export const getSidebarCustomDescription = (
  frontMatter?: Readonly<Record<string, unknown>>
): string | undefined => {
  const customProps = frontMatter?.sidebar_custom_props;

  if (typeof customProps === 'object' && customProps !== null && 'description' in customProps) {
    const value = Reflect.get(customProps, 'description');
    return typeof value === 'string' ? normalizeWhitespace(value) : undefined;
  }

  return undefined;
};

/**
 * Clean page `<meta name="description">`:
 * - Drop Docusaurus `{/* truncate *\/}` and comment placeholder leaks
 * - Prefer `sidebar_custom_props.description` when Docusaurus only extracted an `## Heading \{#id}` line
 * - Otherwise strip trailing backslashes
 */
export const cleanMetaDescription = (
  rawDescription?: string,
  fallbackDescription?: string
): string => {
  const normalizedFallback = fallbackDescription ? normalizeWhitespace(fallbackDescription) : '';
  const trimmedRaw = rawDescription ? rawDescription.trim() : '';

  if (!trimmedRaw || commentArtifactPattern.test(trimmedRaw)) {
    return normalizedFallback;
  }

  if (trailingBackslashPattern.test(trimmedRaw) && normalizedFallback) {
    return normalizedFallback;
  }

  return normalizeWhitespace(trimmedRaw.replace(trailingBackslashPattern, ''));
};

/**
 * Clean description rendered onto the visual OG image card:
 * - Drop `{/* truncate *\/}` and comment placeholder leaks
 * - When Docusaurus auto-extracted a section heading ending with `\` (e.g. `Introduction \`,
 *   `Prerequisites \`), fall back to `sidebar_custom_props.description` or omit the subtitle
 *   entirely rather than painting a bare section heading on the card.
 */
export const getOgImageDescription = (
  rawDescription?: string,
  fallbackDescription?: string
): string => {
  const normalizedFallback = fallbackDescription ? normalizeWhitespace(fallbackDescription) : '';
  const trimmedRaw = rawDescription ? rawDescription.trim() : '';

  if (!trimmedRaw || commentArtifactPattern.test(trimmedRaw)) {
    return normalizedFallback;
  }

  if (trailingBackslashPattern.test(trimmedRaw)) {
    return normalizedFallback;
  }

  return normalizeWhitespace(trimmedRaw);
};

/**
 * Deterministic pure-JS content hash shared across Node build, React SSG, and Cloudflare Workers.
 */
export const computeOgHash = ({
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
}): string => {
  const payload = [
    ogTemplateVersion,
    locale,
    normalizeOgDocKey(permalink),
    category ? normalizeWhitespace(category) : '',
    normalizeWhitespace(title),
    description,
  ].join('\0');

  const characters = Array.from(payload);
  const hashA = characters.reduce(
    (accumulator, character) =>
      (accumulator * 33 + (character.codePointAt(0) ?? 0)) % 4_294_967_291,
    5381
  );
  const hashB = characters.reduce(
    (accumulator, character) =>
      (accumulator * 131 + (character.codePointAt(0) ?? 0)) % 4_294_967_279,
    2_166_136_261
  );

  return `${hashA.toString(36)}${hashB.toString(36)}`.slice(0, 10);
};

/**
 * Build the absolute root-anchored Cloudflare Pages Function OG image URL
 * (`/og/<locale>/<docKey>.<hash>.png`).
 */
export const buildOgImageUrl = ({
  siteUrl,
  locale,
  permalink,
  title,
  description,
  category,
  precomputedHash,
}: {
  siteUrl: string;
  locale: string;
  permalink: string;
  title: string;
  description: string;
  category?: string;
  precomputedHash?: string;
}): string => {
  const docKey = normalizeOgDocKey(permalink);
  const hash =
    precomputedHash ?? computeOgHash({ locale, permalink, title, description, category });
  const encodedLocale = encodeURIComponent(condString(locale) || 'en');

  return new URL(`/og/${encodedLocale}/${encodeURIComponent(docKey)}.${hash}.png`, siteUrl).href;
};
