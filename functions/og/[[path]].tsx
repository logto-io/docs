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
}): Promise<{ entry: OgManifestEntry; cacheControl: string } | undefined> => {
  if (pathSegments.length === 1 && pathSegments[0] === 'default.png') {
    return {
      entry: defaultCardEntry,
      cacheControl: 'public, max-age=86400',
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

  return {
    entry,
    cacheControl:
      entry.hash === requestHash ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
  };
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
  const cacheKey = new Request(`${url.origin}${url.pathname}`, { method: 'GET' });
  const edgeCache = caches.default;
  const cachedResponse = await edgeCache.match(cacheKey);

  if (cachedResponse) {
    return request.method === 'HEAD'
      ? new Response(null, { status: cachedResponse.status, headers: cachedResponse.headers })
      : cachedResponse;
  }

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

  const { entry, cacheControl } = target;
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
  const response = new Response(pngBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'image/png',
      'Content-Length': String(pngBuffer.byteLength),
      'Cache-Control': cacheControl,
    },
  });

  context.waitUntil(edgeCache.put(cacheKey, response.clone()));

  return request.method === 'HEAD'
    ? new Response(null, { status: 200, headers: response.headers })
    : response;
};
