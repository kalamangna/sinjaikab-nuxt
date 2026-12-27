// server/api/a11y/telemetry.post.ts
import { isAllowedTelemetryDomain, normalizeDomain, recordTelemetry } from '../../utils/supabase';

const ALLOWED_EVENT_TYPES = new Set(['impression', 'modal_open', 'feature_toggle', 'reset']);
const ALLOWED_FEATURE_NAMES = new Set([
  'dyslexiaFont',
  'contrast',
  'textSize',
  'textSpacing',
  'highlightLinks',
  'cursor',
  'pauseAnimations',
]);

export default defineEventHandler(async (event) => {
  // Enable CORS for all host websites embedding the widget
  setResponseHeaders(event, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });

  try {
    let body = await readBody(event);

    // If body was sent as text/plain or string, parse JSON
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        body = null;
      }
    }

    if (!body || typeof body !== 'object' || typeof body.domain !== 'string') {
      setResponseStatus(event, 204);
      return '';
    }

    const eventType = body.type !== undefined ? String(body.type) : 'impression';
    if (!ALLOWED_EVENT_TYPES.has(eventType)) {
      setResponseStatus(event, 204);
      return '';
    }

    // Tolak nama fitur tak dikenal agar sampel 300 interaksi tidak tercemar spam
    let cleanFeature: string | undefined;
    let cleanValue: string | undefined;
    if (body.feature !== undefined && body.feature !== null && body.feature !== '') {
      const candidate = String(body.feature).trim();
      if (!ALLOWED_FEATURE_NAMES.has(candidate)) {
        setResponseStatus(event, 204);
        return '';
      }
      cleanFeature = candidate;
    } else if (eventType === 'feature_toggle') {
      setResponseStatus(event, 204);
      return '';
    }

    if (body.value !== undefined && body.value !== null) {
      if (typeof body.value === 'string' || typeof body.value === 'number' || typeof body.value === 'boolean') {
        cleanValue = String(body.value).trim().slice(0, 64);
      }
    }

    const cleanDomain = normalizeDomain(body.domain);
    const cleanPath = String(body.path || '/').toLowerCase().trim();
    if (!isAllowedTelemetryDomain(cleanDomain) || cleanPath.includes('/admin/a11y-stats')) {
      setResponseStatus(event, 204);
      return '';
    }

    await recordTelemetry({
      domain: cleanDomain,
      path: cleanPath,
      type: eventType as 'impression' | 'modal_open' | 'feature_toggle' | 'reset',
      feature: cleanFeature,
      value: cleanValue,
    });
    setResponseStatus(event, 204);
    return '';
  } catch {
    setResponseStatus(event, 204);
    return '';
  }
});
