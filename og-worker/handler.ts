import { ImageResponse } from '@cloudflare/pages-plugin-vercel-og/api';

import {
  ogImageHeight,
  ogImageWidth,
  ogManifestFilename,
  type OgManifest,
  type OgManifestEntry,
} from '../src/utils/og';

import { renderOgCard } from './card';
import { loadFontsForCard } from './fonts';

export type OgWorkerEnv = {
  ASSETS: Fetcher;
};

type ResolvedCardTarget = {
  readonly entry: OgManifestEntry;
  readonly canonicalPath: string;
  readonly cacheStorageControl: string;
  readonly responseCacheControl: string;
};

const supportedLocales = new Set([
  'de',
  'en',
  'es',
  'fr',
  'ja',
  'ko',
  'pt-BR',
  'th',
  'zh-CN',
  'zh-TW',
]);

const hashedBaseNamePattern = /^(.+)\.([\da-z]{6,16})$/;
const staticFallbackImagePath = '/img/og-default.png';
const fallbackCacheControl = 'public, max-age=300';

const defaultCardEntry: OgManifestEntry = {
  title: 'Logto Documentation',
  description:
    'Identity infrastructure for modern apps and AI agents — authentication, authorization, and multi-tenancy in one platform.',
  locale: 'en',
  hash: 'default',
};

// Bounded per-isolate cache (at most 10 supported locales per origin)
const manifestCache = new Map<string, OgManifest>();

const doesManifestMatchLocale = (manifest: OgManifest, locale: string): boolean => {
  const firstEntry = Object.values(manifest)[0];
  return Boolean(firstEntry && firstEntry.locale === locale);
};

const loadLocaleManifest = async (
  env: OgWorkerEnv,
  origin: string,
  locale: string
): Promise<OgManifest | undefined> => {
  const cacheKey = `${origin}:${locale}`;
  const cached = manifestCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const primaryPath =
    locale === 'en' ? `/${ogManifestFilename}` : `/${locale}/${ogManifestFilename}`;
  const primaryResponse = await env.ASSETS.fetch(new URL(primaryPath, origin));

  if (primaryResponse.ok) {
    const parsed = await primaryResponse.json<OgManifest>();

    if (doesManifestMatchLocale(parsed, locale)) {
      manifestCache.set(cacheKey, parsed);
      return parsed;
    }

    return undefined;
  }

  // Never fall back or cache on transient 5xx / non-404 errors; throw so caller serves short-TTL fallback image.
  if (primaryResponse.status !== 404) {
    throw new Error(
      `Failed to load ${primaryPath} from static assets (status ${primaryResponse.status})`
    );
  }

  // Only when `/${locale}/og-manifest.json` returns 404 (e.g., local single-locale `docusaurus build --locale ja`
  // which writes to root `/og-manifest.json`), check root manifest and verify its entries actually belong to `locale`.
  if (locale === 'en') {
    return undefined;
  }

  const rootResponse = await env.ASSETS.fetch(new URL(`/${ogManifestFilename}`, origin));

  if (rootResponse.status === 404) {
    return undefined;
  }

  if (!rootResponse.ok) {
    throw new Error(
      `Failed to load /${ogManifestFilename} from static assets (status ${rootResponse.status})`
    );
  }

  const rootParsed = await rootResponse.json<OgManifest>();

  if (!doesManifestMatchLocale(rootParsed, locale)) {
    return undefined;
  }

  manifestCache.set(cacheKey, rootParsed);
  return rootParsed;
};

const matchManifestEntry = (
  manifest: OgManifest,
  rawFilename: string
): { docKey: string; entry: OgManifestEntry; isCurrentHash: boolean } | undefined => {
  if (!rawFilename.endsWith('.png')) {
    return undefined;
  }

  const baseName = rawFilename.slice(0, -4);
  if (!baseName) {
    return undefined;
  }

  // 1. Direct hashless lookup first (supports legacy `/img/og/<docKey>.png` and dotted keys like `_integrations_permit.io.png`)
  const directDocKey = decodeURIComponent(baseName);
  const directEntry = manifest[directDocKey];

  if (directEntry) {
    return {
      docKey: directDocKey,
      entry: directEntry,
      isCurrentHash: false,
    };
  }

  // 2. Hashed filename lookup (`<docKey>.<hash>.png`)
  const match = hashedBaseNamePattern.exec(baseName);

  if (!match) {
    return undefined;
  }

  const [, rawDocKey = '', requestHash = ''] = match;
  const docKey = decodeURIComponent(rawDocKey);
  const entry = manifest[docKey];

  if (!entry) {
    return undefined;
  }

  return {
    docKey,
    entry,
    isCurrentHash: entry.hash === requestHash,
  };
};

const resolveCardTarget = async ({
  pathSegments,
  env,
  origin,
}: {
  pathSegments: readonly string[];
  env: OgWorkerEnv;
  origin: string;
}): Promise<ResolvedCardTarget | undefined> => {
  if (pathSegments.length === 1 && pathSegments[0] === 'default.png') {
    return {
      entry: defaultCardEntry,
      canonicalPath: '/og/default.png',
      cacheStorageControl: 'public, max-age=86400',
      responseCacheControl: 'public, max-age=86400',
    };
  }

  if (pathSegments.length !== 2) {
    return undefined;
  }

  const [rawLocale = '', rawFilename = ''] = pathSegments;
  const locale = decodeURIComponent(rawLocale);

  if (!supportedLocales.has(locale)) {
    return undefined;
  }

  const manifest = await loadLocaleManifest(env, origin, locale);

  if (!manifest) {
    return undefined;
  }

  const matched = matchManifestEntry(manifest, rawFilename);

  if (!matched || matched.entry.locale !== locale) {
    return undefined;
  }

  const { docKey, entry, isCurrentHash } = matched;

  return {
    entry,
    // Always key edge cache by the manifest's canonical hash so legacy/outdated/arbitrary URLs share one cache entry
    canonicalPath: `/og/${encodeURIComponent(entry.locale)}/${encodeURIComponent(docKey)}.${entry.hash}.png`,
    cacheStorageControl: 'public, max-age=31536000, immutable',
    responseCacheControl: isCurrentHash
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=3600',
  };
};

const buildResponseWithCacheControl = (
  source: Response,
  cacheControl: string,
  method: string
): Response => {
  const headers = new Headers(source.headers);
  headers.set('Cache-Control', cacheControl);

  return method === 'HEAD'
    ? new Response(null, { status: source.status, headers })
    : new Response(source.body, { status: source.status, headers });
};

const serveStaticFallback = async (
  env: OgWorkerEnv,
  origin: string,
  method: string
): Promise<Response> => {
  const fallbackResponse = await env.ASSETS.fetch(new URL(staticFallbackImagePath, origin));

  if (!fallbackResponse.ok) {
    return new Response('Service Unavailable', {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  const headers = new Headers({
    'Content-Type': 'image/png',
    'Cache-Control': fallbackCacheControl,
  });
  const contentLength = fallbackResponse.headers.get('Content-Length');

  if (contentLength) {
    headers.set('Content-Length', contentLength);
  }

  return method === 'HEAD'
    ? new Response(null, { status: 200, headers })
    : new Response(fallbackResponse.body, { status: 200, headers });
};

export const handleOgImageRequest = async (
  context: EventContext<OgWorkerEnv, string, Record<string, unknown>>,
  pathSegments: readonly string[]
): Promise<Response> => {
  const { request, env } = context;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'GET, HEAD' },
    });
  }

  const url = new URL(request.url);

  try {
    const target = await resolveCardTarget({
      pathSegments,
      env,
      origin: url.origin,
    });

    if (!target) {
      return new Response('Not Found', {
        status: 404,
        headers: { 'Cache-Control': 'public, max-age=300' },
      });
    }

    const { entry, canonicalPath, cacheStorageControl, responseCacheControl } = target;
    const canonicalCacheKey = new Request(`${url.origin}${canonicalPath}`, { method: 'GET' });
    const edgeCache = caches.default;
    const cachedResponse = await edgeCache.match(canonicalCacheKey);

    if (cachedResponse) {
      return buildResponseWithCacheControl(cachedResponse, responseCacheControl, request.method);
    }

    const fonts = await loadFontsForCard({
      locale: entry.locale,
      title: entry.title,
      description: entry.description,
      category: entry.category,
    });

    const rendered = new ImageResponse(
      renderOgCard({
        title: entry.title,
        description: entry.description,
        category: entry.category,
        locale: entry.locale,
      }),
      {
        width: ogImageWidth,
        height: ogImageHeight,
        fonts,
      }
    );

    const pngBuffer = await rendered.arrayBuffer();
    const canonicalResponse = new Response(pngBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Length': String(pngBuffer.byteLength),
        'Cache-Control': cacheStorageControl,
      },
    });

    context.waitUntil(edgeCache.put(canonicalCacheKey, canonicalResponse.clone()));

    return buildResponseWithCacheControl(canonicalResponse, responseCacheControl, request.method);
  } catch (error: unknown) {
    console.error('Failed to render dynamic OG image; serving static fallback:', error);
    return serveStaticFallback(env, url.origin, request.method);
  }
};
