import { handleOgImageRequest, type OgWorkerEnv } from '../../og-worker/handler';

export const onRequest: PagesFunction<OgWorkerEnv> = async (context) => {
  const rawPathParam = context.params.path;
  const pathSegments = Array.isArray(rawPathParam)
    ? rawPathParam
    : typeof rawPathParam === 'string'
      ? [rawPathParam]
      : [];

  return handleOgImageRequest(context, pathSegments);
};
