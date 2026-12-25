import { ImageResponse } from '@cloudflare/pages-plugin-vercel-og/api';

import {
  ogImageHeight,
  ogImageWidth,
  ogManifestFilename,
  type OgManifest,
  type OgManifestEntry,
} from '../../src/utils/og';

import { renderOgCard } from './card';
import { loadFontsForCard } from './fonts';

type Env = {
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

const filenamePattern = /^(.+)\.([\da-z]{6,16})\.png$/;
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

const loadLocaleManifest = async (
  env: Env,
  origin: string,
  locale: string
): Promise<OgManifest | undefined> => {
  const cacheKey = `${origin}:${locale}`;
  const cached = manifestCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const candidatePaths =
    locale === 'en'
      ? [`/${ogManifestFilename}`]
      : [`/${locale}/${ogManifestFilename}`, `/${ogManifestFilename}`];

  const fetchFirstAvailable = async (index: number): Promise<OgManifest | undefined> => {
    const candidatePath = candidatePaths[index];

    if (!candidatePath) {
      return undefined;
    }

    const response = await env.ASSETS.fetch(new URL(candidatePath, origin));

    if (response.ok) {
      const parsed = await response.json<OgManifest>();
      manifestCache.set(cacheKey, parsed);
      return parsed;
    }

    return fetchFirstAvailable(index + 1);
  };

  return fetchFirstAvailable(0);
};

const resolveCardTarget = async ({
  pathSegments,
  env,
  origin,
}: {
  pathSegments: readonly string[];
  env: Env;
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

  const match = filenamePattern.exec(rawFilename);

  if (!match) {
    return undefined;
  }

  const [, rawDocKey = '', requestHash = ''] = match;
  const docKey = decodeURIComponent(rawDocKey);
  const manifest = await loadLocaleManifest(env, origin, locale);
  const entry = manifest?.[docKey];

  if (!entry || entry.locale !== locale) {
    return undefined;
  }

  const isCurrentHash = entry.hash === requestHash;

  return {
    entry,
    // Always key edge cache by the manifest's canonical hash so arbitrary/outdated hashes cannot bypass cache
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

const serveStaticFallback = async (env: Env, origin: string, method: string): Promise<Response> => {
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

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env, params } = context;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'GET, HEAD' },
    });
  }

  const url = new URL(request.url);
  const rawPathParam = params.path;
  const pathSegments = Array.isArray(rawPathParam)
    ? rawPathParam
    : typeof rawPathParam === 'string'
      ? [rawPathParam]
      : [];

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

  try {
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
