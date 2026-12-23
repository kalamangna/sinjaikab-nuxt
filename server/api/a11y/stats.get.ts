// server/api/a11y/stats.get.ts
import { createHash, timingSafeEqual } from 'node:crypto';
import { getTelemetryStats } from '../../utils/supabase';

function safeEqual(a: string, b: string): boolean {
  const hashA = createHash('sha256').update(a).digest();
  const hashB = createHash('sha256').update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const expectedSecret = String(config.a11yAdminSecret || '').trim();

  if (!expectedSecret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Kunci admin aksesibilitas belum dikonfigurasi pada server',
    });
  }

  const providedKey = String(getHeader(event, 'x-a11y-key') || '').trim();

  if (!providedKey || !safeEqual(providedKey, expectedSecret)) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Kunci otorisasi tidak valid',
    });
  }

  // Disable caching so dashboard always gets fresh live data
  setHeader(event, 'Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  setHeader(event, 'Pragma', 'no-cache');
  setHeader(event, 'Expires', '0');

  const stats = await getTelemetryStats();
  return {
    success: true,
    data: stats,
    generatedAt: new Date().toISOString(),
  };
});
