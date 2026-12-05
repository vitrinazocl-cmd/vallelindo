/**
 * Webpay Plus - Create Transaction (Netlify Serverless Function v2)
 * Comercializadora Valle Lindo SpA
 * API Transbank Webpay Plus REST v1.2
 */

import { CATALOG_PRODUCTS } from './_lib/catalog-data.mjs';
import {
  TRANSBANK_API_VERSION,
  FETCH_TIMEOUT_MS,
  getWebpayConfig,
  buildCorsHeaders,
  getSafeSiteOrigin,
  resolveSafeReturnUrl,
  sanitizeBuyOrder,
  sanitizeCustomer,
  sanitizeBilling,
  calculateOrderFromCatalog,
  saveOrderRecord,
  linkTokenToOrder
} from './_lib/webpay-utils.mjs';

export default async (req) => {
  const headers = buildCorsHeaders(req, 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  const siteOrigin = getSafeSiteOrigin(req);
  const { isProduction, environment, commerceCode, apiKeySecret, host } = getWebpayConfig();

  // Diagnóstico seguro (GET) para verificar estado de la pasarela
  if (req.method === 'GET') {
    return new Response(
      JSON.stringify({
        ok: true,
        service: 'webpay-create',
        apiVersion: TRANSBANK_API_VERSION,
        environment,
        credentialsConfigured: Boolean(commerceCode && apiKeySecret),
        serverPricingEnabled: true,
        catalogCount: CATALOG_PRODUCTS.length,
        orderPersistence: 'netlify-blobs',
        siteOrigin
      }),
      { status: 200, headers }
    );
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Método no permitido. Utilice POST.' }),
      { status: 405, headers }
    );
  }

  let payload;
  try {
    payload = await req.json();
  } catch (_) {
    return new Response(
      JSON.stringify({ error: 'Cuerpo JSON inválido.' }),
      { status: 400, headers }
    );
  }

  try {
    const {
      buyOrder,
      sessionId,
      returnUrl,
      items,
      shippingType,
      coupon,
      customer,
      docType,
      billing
    } = payload || {};

    const cleanBuyOrder = sanitizeBuyOrder(buyOrder) || `VL-${Math.floor(100000 + Math.random() * 900000)}`;

    // Recalcular estrictamente el monto desde el catálogo del servidor
    const calc = calculateOrderFromCatalog(items, shippingType, coupon);
    if (!calc.ok) {
      return new Response(
        JSON.stringify({ error: calc.error }),
        { status: 400, headers }
      );
    }

    if (!commerceCode || !apiKeySecret) {
      return new Response(
        JSON.stringify({
          error: 'Credenciales productivas de Webpay no configuradas en el servidor. Revise WEBPAY_COMMERCE_CODE y WEBPAY_API_KEY_SECRET.'
        }),
        { status: 500, headers }
      );
    }

    const finalReturnUrl = resolveSafeReturnUrl(returnUrl, siteOrigin);
    const cleanSessionId = String(sessionId || `SES-${Date.now()}`)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 61) || `SES-${Date.now()}`;

    const tbkBody = {
      buy_order: cleanBuyOrder,
      session_id: cleanSessionId,
      amount: calc.total,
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
      return new Response(
        JSON.stringify({
          error: errorMsg,
          environment
        }),
        { status: response.status >= 400 ? response.status : 502, headers }
      );
    }

    // Respaldar orden pendiente en Netlify Blobs (best-effort, no bloquea el cobro si falla)
    const nowIso = new Date().toISOString();
    const orderRecord = {
      orderNum: cleanBuyOrder,
      sessionId: cleanSessionId,
      status: 'PENDING_WEBPAY',
      paymentMethod: 'WEBPAY',
      environment,
      createdAt: nowIso,
      updatedAt: nowIso,
      customer: sanitizeCustomer(customer),
      billing: sanitizeBilling(billing, docType),
      items: calc.items,
      rawSubtotal: calc.rawSubtotal,
      coupon: calc.coupon,
      discountAmt: calc.discountAmt,
      subtotal: calc.subtotal,
      savings: calc.savings,
      shippingType: calc.shippingType,
      isStorePickup: calc.isStorePickup,
      isFreeShipping: calc.isFreeShipping,
      shipping: calc.shipping,
      shipDetail: calc.shipDetail,
      total: calc.total
    };

    await Promise.all([
      saveOrderRecord(isProduction, cleanBuyOrder, orderRecord),
      linkTokenToOrder(isProduction, data.token, cleanBuyOrder)
    ]);

    return new Response(
      JSON.stringify({
        token: data.token,
        url: data.url,
        buyOrder: tbkBody.buy_order,
        amount: calc.total,
        subtotal: calc.subtotal,
        shipping: calc.shipping,
        shippingType: calc.shippingType,
        isStorePickup: calc.isStorePickup,
        shipDetail: calc.shipDetail,
        environment
      }),
      { status: 200, headers }
    );
  } catch (err) {
    const isTimeout = err && err.name === 'AbortError';
    console.error('Excepción en webpay-create:', err);
    return new Response(
      JSON.stringify({
        error: isTimeout
          ? 'Tiempo de espera agotado al conectar con Transbank Webpay.'
          : 'Error interno al inicializar el pago con Webpay.'
      }),
      { status: isTimeout ? 504 : 500, headers }
    );
  }
};
