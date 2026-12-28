const ALLOWED_PATH_PATTERN = /^informasi-pemkab(?:\/[a-zA-Z0-9_-]+)?$/;
const ALLOWED_QUERY_KEYS = [
  'kategori',
  'jenis_dokumen',
  'tahun',
  'search',
  'page',
  'per_page',
] as const;

const pickAllowedQuery = (raw: Record<string, unknown>): Record<string, string> => {
  const clean: Record<string, string> = {};
  for (const key of ALLOWED_QUERY_KEYS) {
    const val = raw[key];
    if (val === undefined || val === null || val === '') continue;
    const str = String(Array.isArray(val) ? val[0] : val).trim().slice(0, 120);
    if (str) clean[key] = str;
  }
  return clean;
};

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

    const query = pickAllowedQuery(getQuery(event));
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
    getKey: (event) => {
      const slug = String(event.context.params?.slug || '').trim().replace(/^\/+|\/+$/g, '');
      const cleanQuery = new URLSearchParams(pickAllowedQuery(getQuery(event))).toString();
      return cleanQuery ? `${slug}?${cleanQuery}` : slug;
    },
    swr: true,
  }
);
