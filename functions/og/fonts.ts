import { type FontOptions, type FontWeight } from '@cloudflare/pages-plugin-vercel-og/api';

/**
 * Legacy Safari User-Agent ensures Google Fonts CSS2 returns `.ttf` (`format('truetype')` /
 * `format('opentype')`) instead of `.woff2`, since Satori's opentype parser requires TTF/OTF.
 */
const legacyFontUserAgent =
  'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1';

const localeGoogleFontMap: Readonly<Record<string, string>> = {
  ja: 'Noto+Sans+JP',
  ko: 'Noto+Sans+KR',
  th: 'Noto+Sans+Thai',
  'zh-CN': 'Noto+Sans+SC',
  'zh-TW': 'Noto+Sans+TC',
};

const fontUrlPattern = /src:\s*url\(([^)]+)\)\s*format\(["'](?:truetype|opentype)["']\)/;

const getUniqueSubsetText = (segments: readonly string[]): string => {
  // Always include `.` and `…` so Satori's `textOverflow: 'ellipsis'` glyph is guaranteed to exist.
  const combined = [...segments, '.…'].join('');
  return Array.from(new Set(Array.from(combined)))
    .filter((char) => char.trim().length > 0 || char === ' ')
    .slice()
    .sort()
    .join('');
};

const fetchGoogleFontSubset = async ({
  familyQuery,
  fontName,
  weight,
  text,
}: {
  familyQuery: string;
  fontName: string;
  weight: FontWeight;
  text: string;
}): Promise<FontOptions | undefined> => {
  if (!text) {
    return undefined;
  }

  const cssUrl = `https://fonts.googleapis.com/css2?family=${familyQuery}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const cssResponse = await fetch(cssUrl, {
    headers: { 'User-Agent': legacyFontUserAgent },
    cf: { cacheTtl: 86_400, cacheEverything: true },
  });

  if (!cssResponse.ok) {
    throw new Error(`Failed to fetch Google Fonts CSS (${cssResponse.status}) for ${familyQuery}`);
  }

  const cssText = await cssResponse.text();
  const fontUrl = fontUrlPattern.exec(cssText)?.[1];

  if (!fontUrl) {
    return undefined;
  }

  const fontResponse = await fetch(fontUrl, {
    cf: { cacheTtl: 604_800, cacheEverything: true },
  });

  if (!fontResponse.ok) {
    throw new Error(`Failed to fetch font binary (${fontResponse.status}) for ${familyQuery}`);
  }

  return {
    name: fontName,
    data: await fontResponse.arrayBuffer(),
    weight,
    style: 'normal',
  };
};

export const loadFontsForCard = async ({
  locale,
  title,
  description,
  category,
}: {
  locale: string;
  title: string;
  description: string;
  category?: string;
}): Promise<FontOptions[]> => {
  const headingText = getUniqueSubsetText([title]);
  const bodyText = description ? getUniqueSubsetText([description]) : '';
  const badgeText = category ? getUniqueSubsetText([category]) : '';
  const secondaryFamily = localeGoogleFontMap[locale];

  const requests: Array<Promise<FontOptions | undefined>> = [
    fetchGoogleFontSubset({
      familyQuery: 'Inter',
      fontName: 'Inter',
      weight: 700,
      text: headingText,
    }),
    ...(bodyText
      ? [
          fetchGoogleFontSubset({
            familyQuery: 'Inter',
            fontName: 'Inter',
            weight: 400,
            text: bodyText,
          }),
        ]
      : []),
    ...(badgeText
      ? [
          fetchGoogleFontSubset({
            familyQuery: 'Inter',
            fontName: 'Inter',
            weight: 600,
            text: badgeText,
          }),
        ]
      : []),
    ...(secondaryFamily
      ? [
          fetchGoogleFontSubset({
            familyQuery: secondaryFamily,
            fontName: 'NotoSansLocale',
            weight: 700,
            text: headingText,
          }),
          ...(bodyText
            ? [
                fetchGoogleFontSubset({
                  familyQuery: secondaryFamily,
                  fontName: 'NotoSansLocale',
                  weight: 400,
                  text: bodyText,
                }),
              ]
            : []),
          ...(badgeText
            ? [
                fetchGoogleFontSubset({
                  familyQuery: secondaryFamily,
                  fontName: 'NotoSansLocale',
                  weight: 600,
                  text: badgeText,
                }),
              ]
            : []),
        ]
      : []),
  ];

  const loaded = await Promise.all(requests);
  return loaded.filter((font): font is FontOptions => font !== undefined);
};
