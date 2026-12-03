/**
 * Webpay Plus - Return Handler & Transaction Commit (Netlify Serverless Function)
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

/**
 * Determina el origen propio del comercio.
 * IMPORTANTE: NUNCA usar event.headers['origin'], ya que en el POST de retorno
 * el navegador envía Origin: https://webpay3g.transbank.cl (el dominio de Transbank).
 */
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

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildComprobanteUrl(siteOrigin, queryObj) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(queryObj)) {
    if (v !== undefined && v !== null && String(v) !== '') {
      qs.set(k, String(v));
    }
  }
  return `${siteOrigin}/comprobante.html?${qs.toString()}`;
}

function buildRedirectResponse(targetUrl) {
  const safeAttr = escapeHtmlAttr(targetUrl);
  const safeJsLiteral = JSON.stringify(targetUrl).replace(/</g, '\\u003c');

  return {
    statusCode: 303,
    headers: {
      'Location': targetUrl,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'X-Content-Type-Options': 'nosniff'
    },
    body: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Redirigiendo a Comercializadora Valle Lindo...</title>
  <meta http-equiv="refresh" content="0;url=${safeAttr}">
  <script>window.location.replace(${safeJsLiteral});</script>
</head>
<body style="font-family: sans-serif; text-align: center; padding: 40px;">
  <h2>Procesando el resultado de su pago con Webpay...</h2>
  <p>Si no es redirigido automáticamente en unos segundos, <a href="${safeAttr}">haga clic aquí</a>.</p>
</body>
</html>`
  };
}

exports.handler = async (event) => {
  const siteOrigin = getSafeSiteOrigin(event.headers);

  // Parsear parámetros desde query string o cuerpo POST (form-urlencoded o JSON)
  const queryParams = event.queryStringParameters || {};
  let bodyParams = {};

  if (event.body) {
    let rawBody = event.body;
    if (event.isBase64Encoded) {
      rawBody = Buffer.from(rawBody, 'base64').toString('utf-8');
    }

    try {
      if (rawBody.trim().startsWith('{')) {
        bodyParams = JSON.parse(rawBody);
      } else {
        const search = new URLSearchParams(rawBody);
        for (const [key, val] of search.entries()) {
          bodyParams[key] = val;
        }
      }
    } catch (e) {
      console.warn('No se pudo parsear el cuerpo de la petición:', e.message);
    }
  }

  // Combinar parámetros (el body tiene prioridad sobre queryParams)
  const params = { ...queryParams, ...bodyParams };
  const tokenWs = typeof params.token_ws === 'string' ? params.token_ws.trim() : '';
  const tbkToken = typeof params.TBK_TOKEN === 'string' ? params.TBK_TOKEN.trim() : '';
  const tbkOrdenCompra = typeof params.TBK_ORDEN_COMPRA === 'string' ? params.TBK_ORDEN_COMPRA.trim() : '';
  const tbkIdSesion = typeof params.TBK_ID_SESION === 'string' ? params.TBK_ID_SESION.trim() : '';

  // Configuración estricta de ambiente desde el servidor (sin bypass por prefijo de token en producción)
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

  console.log('Webpay Return recibido:', {
    env: isProduction ? 'PRODUCTION' : 'INTEGRATION',
    hasTokenWs: Boolean(tokenWs),
    hasTbkToken: Boolean(tbkToken),
    tbkOrdenCompra: tbkOrdenCompra || null
  });

  // ESCENARIO 4 (Normativa Transbank): Error en formulario de pago (vienen token_ws Y TBK_TOKEN simultáneamente)
  // NO se debe ejecutar commit.
  if (tokenWs && tbkToken) {
    console.warn('Transacción Webpay con error en formulario (token_ws + TBK_TOKEN):', { tbkOrdenCompra, tbkIdSesion });
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      order: tbkOrdenCompra,
      message: 'Ocurrió un error durante el proceso de pago en Webpay. No se realizó ningún cargo.'
    }));
  }

  // ESCENARIO 2 (Normativa Transbank): Pago anulado / cancelado por el usuario (TBK_TOKEN sin token_ws)
  if (!tokenWs && tbkToken) {
    console.log('Transacción Webpay anulada por el usuario:', { tbkOrdenCompra, tbkIdSesion });
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'aborted',
      order: tbkOrdenCompra
    }));
  }

  // ESCENARIO 3 (Normativa Transbank): Timeout en formulario (>10 min, solo TBK_ORDEN_COMPRA / TBK_ID_SESION)
  if (!tokenWs && !tbkToken && (tbkOrdenCompra || tbkIdSesion)) {
    console.log('Transacción Webpay expirada por timeout:', { tbkOrdenCompra, tbkIdSesion });
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'timeout',
      order: tbkOrdenCompra
    }));
  }

  // INVOCACIÓN INVÁLIDA: Sin ningún parámetro Webpay
  if (!tokenWs) {
    console.warn('Webpay Return invocado sin parámetros de transacción');
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      message: 'No se recibió el token de la transacción.'
    }));
  }

  // Validar formato seguro del token antes de llamar a Transbank
  if (!/^[a-zA-Z0-9_-]{10,128}$/.test(tokenWs)) {
    console.warn('Formato de token_ws inválido');
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      message: 'El token de transacción recibido no es válido.'
    }));
  }

  if (!commerceCode || !apiKeySecret) {
    console.error('Credenciales productivas de Webpay no configuradas en el servidor.');
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      message: 'Configuración de pasarela incompleta en el servidor.'
    }));
  }

  // ESCENARIO 1 (Flujo Normal): Confirmar (Commit) la transacción con Transbank v1.2
  try {
    const commitUrl = `${host}/rswebpaytransaction/api/webpay/${TRANSBANK_API_VERSION}/transactions/${encodeURIComponent(tokenWs)}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response;
    let rawText = '';
    try {
      response = await fetch(commitUrl, {
        method: 'PUT',
        headers: {
          'Tbk-Api-Key-Id': commerceCode,
          'Tbk-Api-Key-Secret': apiKeySecret,
          'Content-Type': 'application/json'
        },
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
      data = { error_message: `Respuesta inesperada de Transbank (HTTP ${response.status})` };
    }

    console.log('Resultado commit Transbank:', {
      httpStatus: response.status,
      status: data.status,
      responseCode: data.response_code,
      buyOrder: data.buy_order
    });

    // Transacción APROBADA: HTTP 200 + response_code === 0 + status === 'AUTHORIZED'
    if (response.ok && data.response_code === 0 && data.status === 'AUTHORIZED') {
      return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
        status: 'approved',
        order: data.buy_order || '',
        amount: data.amount || 0,
        auth: data.authorization_code || '',
        card: data.card_detail?.card_number || '',
        type: data.payment_type_code || '',
        shares: data.installments_number || 0,
        shares_amount: data.installments_amount || 0,
        date: data.transaction_date || '',
        vci: data.vci || ''
      }));
    }

    // Error técnico / token inválido o ya confirmado
    if (!response.ok && data.response_code === undefined) {
      return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
        status: 'error',
        order: data.buy_order || tbkOrdenCompra || '',
        message: data.error_message || 'No fue posible confirmar la transacción con Transbank.'
      }));
    }

    // Transacción RECHAZADA por el banco emisor
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'rejected',
      order: data.buy_order || tbkOrdenCompra || '',
      code: data.response_code ?? -1,
      amount: data.amount || 0
    }));
  } catch (err) {
    const isTimeout = err && err.name === 'AbortError';
    console.error('Error durante commit en Transbank:', err);
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      order: tbkOrdenCompra || '',
      message: isTimeout
        ? 'Tiempo de espera agotado al confirmar el pago con Transbank.'
        : 'Error de comunicación al confirmar la transacción.'
    }));
  }
};
