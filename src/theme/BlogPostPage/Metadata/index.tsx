import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import { PageMetadata } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import {
  buildOgImageUrl,
  cleanMetaDescription,
  getOgImageDescription,
  ogImageHeight,
  ogImageWidth,
} from '@site/src/utils/og';

export default function BlogPostPageMetadata(): JSX.Element {
  const { assets, metadata } = useBlogPost();
  const {
    siteConfig: { url: siteUrl },
    i18n: { currentLocale },
  } = useDocusaurusContext();

  const { title, description, date, tags, authors, frontMatter, permalink } = metadata;
  const { keywords } = frontMatter;
  const resolvedTitle = frontMatter.title_meta ?? title;
  const metaDescription = cleanMetaDescription(description);
  const ogDescription = getOgImageDescription(description);
  const customImage = assets.image ?? frontMatter.image;
  const generatedOgImage = buildOgImageUrl({
    siteUrl,
    locale: currentLocale,
    permalink,
    title: resolvedTitle,
    description: ogDescription,
  });

  return (
    <PageMetadata
      title={resolvedTitle}
      description={metaDescription}
      keywords={keywords}
      image={customImage ?? generatedOgImage}
    >
      {!customImage && <meta property="og:image:width" content={String(ogImageWidth)} />}
      {!customImage && <meta property="og:image:height" content={String(ogImageHeight)} />}
      <meta property="og:type" content="article" />
      <meta property="article:published_time" content={date} />
      {authors.some((author) => author.url) && (
        <meta
          property="article:author"
          content={authors
            .map((author) => author.url)
            .filter(Boolean)
            .join(',')}
        />
      )}
      {tags.length > 0 && (
        <meta property="article:tag" content={tags.map((tag) => tag.label).join(',')} />
      )}
    </PageMetadata>
  );
}
