import { handleOgImageRequest, type OgWorkerEnv } from '../../../../og-worker/handler';

export const onRequest: PagesFunction<OgWorkerEnv> = async (context) => {
  const { locale, filename } = context.params;
  const resolvedLocale = typeof locale === 'string' ? locale : '';
  const resolvedFilename = typeof filename === 'string' ? filename : '';

  return handleOgImageRequest(context, [resolvedLocale, resolvedFilename]);
};
