import { handleOgImageRequest, type OgWorkerEnv } from '../../../og-worker/handler';

export const onRequest: PagesFunction<OgWorkerEnv> = async (context) => {
  const { filename } = context.params;
  const resolvedFilename = typeof filename === 'string' ? filename : '';

  return handleOgImageRequest(context, ['en', resolvedFilename]);
};
