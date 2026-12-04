/**
 * Webpay Plus - Return Handler & Transaction Commit (Netlify Serverless Function v2)
 * Comercializadora Valle Lindo SpA
 * API Transbank Webpay Plus REST v1.2
 */

import {
  TRANSBANK_API_VERSION,
  FETCH_TIMEOUT_MS,
  getWebpayConfig,
  getSafeSiteOrigin,
  updateOrderRecord,
  resolveOrderByToken
} from './_lib/webpay-utils.mjs';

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

  return new Response(
    `<!DOCTYPE html>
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
</html>`,
    {
      status: 303,
      headers: {
        'Location': targetUrl,
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff'
      }
    }
  );
}

async function parseReturnParams(req) {
  const params = {};

  try {
    const url = new URL(req.url);
    for (const [key, val] of url.searchParams.entries()) {
      params[key] = val;
    }
  } catch (_) {
    // Ignore
  }

  if (req.method === 'POST') {
    try {
      const rawBody = await req.text();
      if (rawBody) {
        if (rawBody.trim().startsWith('{')) {
          const jsonBody = JSON.parse(rawBody);
          if (jsonBody && typeof jsonBody === 'object') {
            Object.assign(params, jsonBody);
          }
        } else {
          const search = new URLSearchParams(rawBody);
          for (const [key, val] of search.entries()) {
            params[key] = val;
          }
        }
      }
    } catch (err) {
      console.warn('No se pudo parsear el cuerpo del retorno Webpay:', err?.message || err);
    }
  }

  return params;
}

export default async (req) => {
  const siteOrigin = getSafeSiteOrigin(req);
  const params = await parseReturnParams(req);

  const tokenWs = typeof params.token_ws === 'string' ? params.token_ws.trim() : '';
  const tbkToken = typeof params.TBK_TOKEN === 'string' ? params.TBK_TOKEN.trim() : '';
  const tbkOrdenCompra = typeof params.TBK_ORDEN_COMPRA === 'string' ? params.TBK_ORDEN_COMPRA.trim() : '';
  const tbkIdSesion = typeof params.TBK_ID_SESION === 'string' ? params.TBK_ID_SESION.trim() : '';

  const { isProduction, environment, commerceCode, apiKeySecret, host } = getWebpayConfig();

  console.log('Webpay Return recibido:', {
    env: environment,
    hasTokenWs: Boolean(tokenWs),
    hasTbkToken: Boolean(tbkToken),
    tbkOrdenCompra: tbkOrdenCompra || null
  });

  // ESCENARIO 4 (Normativa Transbank): Error en formulario (token_ws + TBK_TOKEN simultáneamente). NO hacer commit.
  if (tokenWs && tbkToken) {
    const resolvedOrder = tbkOrdenCompra || (await resolveOrderByToken(isProduction, tokenWs));
    if (resolvedOrder) {
      await updateOrderRecord(isProduction, resolvedOrder, {
        status: 'FORM_ERROR',
        transbank: { error: 'Formulario Webpay reportó error (token_ws + TBK_TOKEN)' }
      });
    }
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'error',
      order: resolvedOrder,
      message: 'Ocurrió un error durante el proceso de pago en Webpay. No se realizó ningún cargo.'
    }));
  }

  // ESCENARIO 2 (Normativa Transbank): Pago anulado / cancelado por el usuario (TBK_TOKEN sin token_ws)
  if (!tokenWs && tbkToken) {
    const resolvedOrder = tbkOrdenCompra || (await resolveOrderByToken(isProduction, tbkToken));
    if (resolvedOrder) {
      await updateOrderRecord(isProduction, resolvedOrder, {
        status: 'ABORTED',
        transbank: { abortedByUser: true }
      });
    }
    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'aborted',
      order: resolvedOrder
    }));
  }

  // ESCENARIO 3 (Normativa Transbank): Timeout en formulario (>10 min)
  if (!tokenWs && !tbkToken && (tbkOrdenCompra || tbkIdSesion)) {
    if (tbkOrdenCompra) {
      await updateOrderRecord(isProduction, tbkOrdenCompra, {
        status: 'TIMEOUT',
        transbank: { expired: true }
      });
    }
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

    const resolvedOrder = data.buy_order || tbkOrdenCompra || (await resolveOrderByToken(isProduction, tokenWs));

    // Transacción APROBADA: HTTP 200 + response_code === 0 + status === 'AUTHORIZED'
    if (response.ok && data.response_code === 0 && data.status === 'AUTHORIZED') {
      if (resolvedOrder) {
        await updateOrderRecord(isProduction, resolvedOrder, {
          status: 'AUTHORIZED',
          paidAt: new Date().toISOString(),
          transbank: {
            status: data.status,
            responseCode: data.response_code,
            authorizationCode: data.authorization_code || '',
            cardNumber: data.card_detail?.card_number || '',
            paymentTypeCode: data.payment_type_code || '',
            installmentsNumber: data.installments_number || 0,
            installmentsAmount: data.installments_amount || 0,
            transactionDate: data.transaction_date || '',
            accountingDate: data.accounting_date || '',
            vci: data.vci || '',
            amount: data.amount || 0
          }
        });
      }

      return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
        status: 'approved',
        order: resolvedOrder || '',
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
      if (resolvedOrder) {
        await updateOrderRecord(isProduction, resolvedOrder, {
          status: 'COMMIT_ERROR',
          transbank: {
            httpStatus: response.status,
            errorMessage: data.error_message || 'Error técnico en commit Transbank'
          }
        });
      }
      return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
        status: 'error',
        order: resolvedOrder || '',
        message: data.error_message || 'No fue posible confirmar la transacción con Transbank.'
      }));
    }

    // Transacción RECHAZADA por el banco emisor
    if (resolvedOrder) {
      await updateOrderRecord(isProduction, resolvedOrder, {
        status: 'REJECTED',
        transbank: {
          status: data.status || 'FAILED',
          responseCode: data.response_code ?? -1,
          amount: data.amount || 0,
          transactionDate: data.transaction_date || ''
        }
      });
    }

    return buildRedirectResponse(buildComprobanteUrl(siteOrigin, {
      status: 'rejected',
      order: resolvedOrder || '',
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
