/**
 * Webpay Plus - Create Transaction (Netlify Serverless Function)
 * Comercializadora Valle Lindo
 * API Transbank Webpay Plus REST v1.2
 */

const INTEGRATION_COMMERCE_CODE = '597055555532';
const INTEGRATION_API_KEY_SECRET = '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
const TRANSBANK_API_VERSION = 'v1.2';
const FETCH_TIMEOUT_MS = 8500; // Menor al límite de 10s de Netlify Functions

function sanitizeEnv(val) {
  return (val || '').replace(/^["']|["']$/g, '').trim();
}

function getHeader(headers, name) {
  if (!headers) return '';
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return String(v || '');
  }
  return '';
}

function isAllowedOrigin(origin) {
  if (!origin || typeof origin !== 'string') return false;
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'vallelindo.cl' ||
      host === 'www.vallelindo.cl' ||
      host === 'comercializadoravallelindo.cl' ||
      host === 'www.comercializadoravallelindo.cl' ||
      host.endsWith('.netlify.app') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch (_) {
    return false;
  }
}

function getSafeSiteOrigin(headers) {
  const rawHost = (getHeader(headers, 'x-forwarded-host') || getHeader(headers, 'host')).split(',')[0].trim();
  if (rawHost && /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost);
    const rawProto = getHeader(headers, 'x-forwarded-proto').split(',')[0].trim().toLowerCase();
    const proto = (rawProto === 'http' || rawProto === 'https') ? rawProto : (isLocal ? 'http' : 'https');
    return `${proto}://${rawHost}`;
  }

  const envUrl = sanitizeEnv(process.env.SITE_URL || process.env.URL);
  if (envUrl && /^https?:\/\/[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(envUrl)) {
    return envUrl;
  }

  return 'https://www.vallelindo.cl';
}

function resolveSafeReturnUrl(requestedReturnUrl, siteOrigin) {
  const fallback = `${siteOrigin}/api/webpay-return`;
  if (!requestedReturnUrl || typeof requestedReturnUrl !== 'string') {
    return fallback;
  }
  try {
    const parsed = new URL(requestedReturnUrl);
    const allowedPaths = ['/api/webpay-return', '/.netlify/functions/webpay-return'];
    if ((parsed.origin === siteOrigin || isAllowedOrigin(parsed.origin)) && allowedPaths.includes(parsed.pathname)) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch (_) {
    // Fallback seguro
  }
  return fallback;
}

exports.handler = async (event) => {
  const siteOrigin = getSafeSiteOrigin(event.headers);
  const reqOrigin = getHeader(event.headers, 'origin').trim();
  // Soporta vallelindo.cl, www.vallelindo.cl, previews Netlify y localhost sin bloqueos CORS
  const corsOrigin = isAllowedOrigin(reqOrigin) ? reqOrigin : '*';

  const headers = {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  // Configuración estricta de ambiente desde el servidor (sin bypass desde cliente)
  const rawEnv = sanitizeEnv(process.env.WEBPAY_ENV || 'INTEGRATION').toUpperCase();
  const isProduction = rawEnv === 'PRODUCTION' || rawEnv === 'PRODUCCION';

  const commerceCode = isProduction
    ? sanitizeEnv(process.env.WEBPAY_COMMERCE_CODE)
    : INTEGRATION_COMMERCE_CODE;
  const apiKeySecret = isProduction
    ? sanitizeEnv(process.env.WEBPAY_API_KEY_SECRET)
    : INTEGRATION_API_KEY_SECRET;
  const host = isProduction
    ? 'https://webpay3g.transbank.cl'
    : 'https://webpay3gint.transbank.cl';

  // Diagnóstico seguro (GET) para verificar que la Netlify Function está activa y configurada
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        service: 'webpay-create',
        apiVersion: TRANSBANK_API_VERSION,
        environment: isProduction ? 'PRODUCTION' : 'INTEGRATION',
        credentialsConfigured: Boolean(commerceCode && apiKeySecret),
        siteOrigin
      })
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido. Utilice POST.' })
    };
  }

  let payload;
  try {
    let rawBody = event.body || '{}';
    if (event.isBase64Encoded) {
      rawBody = Buffer.from(rawBody, 'base64').toString('utf-8');
    }
    payload = JSON.parse(rawBody);
  } catch (_) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Cuerpo JSON inválido.' })
    };
  }

  try {
    const { buyOrder, sessionId, amount, returnUrl } = payload || {};
    const cleanBuyOrder = typeof buyOrder === 'string'
      ? buyOrder.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 26)
      : '';
    const numericAmount = Number(amount);
    const roundedAmount = Math.round(numericAmount);

    if (!cleanBuyOrder || !Number.isFinite(numericAmount) || roundedAmount <= 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Faltan parámetros válidos: buyOrder (alfanumérico) y amount (número > 0).' })
      };
    }

    if (!commerceCode || !apiKeySecret) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: 'Credenciales productivas de Webpay no configuradas en el servidor. Revise WEBPAY_COMMERCE_CODE y WEBPAY_API_KEY_SECRET.'
        })
      };
    }

    const finalReturnUrl = resolveSafeReturnUrl(returnUrl, siteOrigin);
    const cleanSessionId = String(sessionId || `SES-${Date.now()}`)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 61) || `SES-${Date.now()}`;

    const tbkBody = {
      buy_order: cleanBuyOrder,
      session_id: cleanSessionId,
      amount: roundedAmount,
      return_url: finalReturnUrl
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response;
    let rawText = '';
    try {
      response = await fetch(`${host}/rswebpaytransaction/api/webpay/${TRANSBANK_API_VERSION}/transactions`, {
        method: 'POST',
        headers: {
          'Tbk-Api-Key-Id': commerceCode,
          'Tbk-Api-Key-Secret': apiKeySecret,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(tbkBody),
        signal: controller.signal
      });
      rawText = await response.text();
    } finally {
      clearTimeout(timeoutId);
    }

    let data = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch (_) {
      data = { error_message: `Respuesta no válida de Transbank (HTTP ${response.status})` };
    }

    if (!response.ok || !data.token || !data.url) {
      console.error('Error de Transbank Webpay create:', response.status, data);
      let errorMsg = data.error_message || 'Error al iniciar transacción en Webpay Plus';
      if (response.status === 401) {
        errorMsg = 'Transbank rechazó la autenticación (401 Not Authorized). Verifique el código de comercio y llave secreta para el ambiente ' + (isProduction ? 'Producción' : 'Integración') + '.';
      }
      return {
        statusCode: response.status >= 400 ? response.status : 502,
        headers,
        body: JSON.stringify({
          error: errorMsg,
          environment: isProduction ? 'PRODUCTION' : 'INTEGRATION'
        })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        token: data.token,
        url: data.url,
        buyOrder: tbkBody.buy_order,
        environment: isProduction ? 'PRODUCTION' : 'INTEGRATION'
      })
    };
  } catch (err) {
    const isTimeout = err && err.name === 'AbortError';
    console.error('Excepción en webpay-create:', err);
    return {
      statusCode: isTimeout ? 504 : 500,
      headers,
      body: JSON.stringify({
        error: isTimeout
          ? 'Tiempo de espera agotado al conectar con Transbank Webpay.'
          : 'Error interno al inicializar el pago con Webpay.'
      })
    };
  }
};
