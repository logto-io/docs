import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { PageMetadata } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import {
  buildOgImageUrl,
  cleanMetaDescription,
  getOgImageDescription,
  getSidebarCustomDescription,
  ogImageHeight,
  ogImageWidth,
} from '@site/src/utils/og';

export default function DocItemMetadata(): JSX.Element {
  const { metadata, frontMatter, assets } = useDoc();
  const {
    siteConfig: { url: siteUrl },
    i18n: { currentLocale },
  } = useDocusaurusContext();

  const fallbackDescription = getSidebarCustomDescription(frontMatter);
  const metaDescription = cleanMetaDescription(metadata.description, fallbackDescription);
  const ogDescription = getOgImageDescription(metadata.description, fallbackDescription);
  const customImage = assets.image ?? frontMatter.image;
  const generatedOgImage = buildOgImageUrl({
    siteUrl,
    locale: currentLocale,
    permalink: metadata.permalink,
    title: metadata.title,
    description: ogDescription,
  });

  return (
    <PageMetadata
      title={metadata.title}
      description={metaDescription}
      keywords={frontMatter.keywords}
      image={customImage ?? generatedOgImage}
    >
      {!customImage && <meta property="og:image:width" content={String(ogImageWidth)} />}
      {!customImage && <meta property="og:image:height" content={String(ogImageHeight)} />}
    </PageMetadata>
  );
}
