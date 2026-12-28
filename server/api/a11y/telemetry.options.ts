// server/api/a11y/telemetry.options.ts
import { isAllowedTelemetryDomain, normalizeDomain } from '../../utils/supabase';

export default defineEventHandler((event) => {
  const originHeader = String(getHeader(event, 'origin') || '').trim();
  let originHost = '';
  if (originHeader) {
    try {
      originHost = normalizeDomain(new URL(originHeader).hostname);
    } catch {
      originHost = '';
    }
  }

  setResponseHeader(event, 'Vary', 'Origin');
  if (originHeader && isAllowedTelemetryDomain(originHost)) {
    setResponseHeaders(event, {
      'Access-Control-Allow-Origin': originHeader,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    });
  }
  setResponseStatus(event, 204);
  return '';
});
