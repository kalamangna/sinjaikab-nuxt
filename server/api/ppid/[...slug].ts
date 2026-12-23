const ALLOWED_PATH_PATTERN = /^informasi-pemkab(?:\/[a-zA-Z0-9_-]+)?$/;

export default defineCachedEventHandler(
  async (event) => {
    const rawSlug = String(event.context.params?.slug || '').trim();
    const normalizedPath = rawSlug.replace(/^\/+|\/+$/g, '');

    if (
      !normalizedPath ||
      normalizedPath.includes('..') ||
      normalizedPath.includes('\\') ||
      normalizedPath.includes('%') ||
      !ALLOWED_PATH_PATTERN.test(normalizedPath)
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Path API PPID tidak valid',
      });
    }

    const query = getQuery(event);
    const targetUrl = `https://ppidkab.sinjaikab.go.id/api/v1/${normalizedPath}`;

    try {
      return await $fetch(targetUrl, {
        query,
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        },
        timeout: 15000,
      });
    } catch (error: any) {
      throw createError({
        statusCode: error?.response?.status || error?.statusCode || 500,
        statusMessage: error?.message || 'Failed to proxy request to PPID API',
      });
    }
  },
  {
    maxAge: 60 * 10,
    name: 'ppid-api-proxy',
    getKey: (event) => event.node.req.url || event.path,
    swr: true,
  }
);
