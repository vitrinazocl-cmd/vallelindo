/**
 * Orders API (Netlify Serverless Function v2 + Netlify Blobs)
 * - POST /api/orders: Registra órdenes de Transferencia Bancaria y Contra Entrega con validación de catálogo en servidor.
 * - GET  /api/orders?order=VL-XXXXXX&auth=YYYYYY: Recupera comprobante verificado de una orden Webpay AUTORIZADA (respaldo móvil/3DS).
 * - GET  /api/orders (con header X-Admin-Auth): Lista las órdenes persistidas para el panel admin.html.
 */

import {
  getWebpayConfig,
  buildCorsHeaders,
  sanitizeBuyOrder,
  sanitizeCustomer,
  sanitizeBilling,
  calculateOrderFromCatalog,
  getOrdersStore,
  saveOrderRecord,
  getOrderRecord,
  timingSafeEqualStr,
  verifyAdminHeader
} from './_lib/webpay-utils.mjs';

export default async (req) => {
  const headers = buildCorsHeaders(req, 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  const { isProduction, environment } = getWebpayConfig();

  // ------------------------------------------------------------------
  // POST: Registrar orden de Transferencia Bancaria o Contra Entrega
  // ------------------------------------------------------------------
  if (req.method === 'POST') {
    let payload;
    try {
      payload = await req.json();
    } catch (_) {
      return new Response(JSON.stringify({ error: 'Cuerpo JSON inválido.' }), { status: 400, headers });
    }

    const {
      buyOrder,
      paymentMethod,
      items,
      shippingType,
      coupon,
      customer,
      docType,
      billing
    } = payload || {};

    const cleanMethod = String(paymentMethod || '').toUpperCase();
    if (cleanMethod !== 'TRANSFERENCIA' && cleanMethod !== 'CONTRAENTREGA') {
      return new Response(
        JSON.stringify({ error: 'Método inválido para registro directo. Use Webpay para pagos con tarjeta.' }),
        { status: 400, headers }
      );
    }

    const calc = calculateOrderFromCatalog(items, shippingType, coupon);
    if (!calc.ok) {
      return new Response(JSON.stringify({ error: calc.error }), { status: 400, headers });
    }

    const orderNum = sanitizeBuyOrder(buyOrder) || `VL-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();
    const status = cleanMethod === 'TRANSFERENCIA' ? 'PENDING_TRANSFER' : 'PENDING_COD';

    const orderRecord = {
      orderNum,
      status,
      paymentMethod: cleanMethod,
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

    const persisted = await saveOrderRecord(isProduction, orderNum, orderRecord);

    return new Response(
      JSON.stringify({
        ok: true,
        persisted,
        orderNum,
        status,
        paymentMethod: cleanMethod,
        subtotal: calc.subtotal,
        savings: calc.savings,
        shipping: calc.shipping,
        shippingType: calc.shippingType,
        isStorePickup: calc.isStorePickup,
        shipDetail: calc.shipDetail,
        total: calc.total,
        items: calc.items
      }),
      { status: 200, headers }
    );
  }

  // ------------------------------------------------------------------
  // GET: Recuperación de comprobante Webpay autorizado O listado Admin
  // ------------------------------------------------------------------
  if (req.method === 'GET') {
    const url = new URL(req.url);
    const orderParam = sanitizeBuyOrder(url.searchParams.get('order') || '');
    const authParam = (url.searchParams.get('auth') || '').trim();

    // Modo 1: Recuperación verificada de comprobante Webpay (requiere order + authCode exacto)
    if (orderParam && authParam) {
      const record = await getOrderRecord(isProduction, orderParam);
      const storedAuth = record?.transbank?.authorizationCode || '';
      if (
        !record ||
        record.status !== 'AUTHORIZED' ||
        !storedAuth ||
        !timingSafeEqualStr(storedAuth, authParam)
      ) {
        return new Response(JSON.stringify({ ok: false, error: 'Comprobante no encontrado.' }), { status: 404, headers });
      }

      return new Response(
        JSON.stringify({
          ok: true,
          order: {
            orderNum: record.orderNum,
            status: record.status,
            paymentMethod: record.paymentMethod,
            createdAt: record.createdAt,
            paidAt: record.paidAt,
            customer: record.customer,
            billing: record.billing,
            items: record.items,
            subtotal: record.subtotal,
            shipping: record.shipping,
            shippingType: record.shippingType || 'radio_8km',
            isStorePickup: record.isStorePickup ?? (record.shippingType === 'retiro_tienda'),
            shipDetail: record.shipDetail,
            total: record.total,
            transbank: record.transbank
          }
        }),
        { status: 200, headers }
      );
    }

    // Modo 2: Listado completo para panel administrativo (requiere X-Admin-Auth)
    if (!verifyAdminHeader(req)) {
      return new Response(JSON.stringify({ error: 'No autorizado.' }), { status: 401, headers });
    }

    try {
      const store = getOrdersStore(isProduction);
      const { blobs } = await store.list({ prefix: 'orders/' });
      const recentBlobs = blobs.slice(0, 60);
      const loaded = await Promise.all(
        recentBlobs.map(async (b) => {
          try {
            return await store.get(b.key, { type: 'json' });
          } catch (_) {
            return null;
          }
        })
      );
      const orders = loaded
        .filter(Boolean)
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

      return new Response(
        JSON.stringify({ ok: true, environment, count: orders.length, orders }),
        { status: 200, headers }
      );
    } catch (err) {
      console.error('[Orders] Error listando órdenes:', err);
      return new Response(
        JSON.stringify({ ok: false, error: 'Error al consultar órdenes almacenadas.' }),
        { status: 500, headers }
      );
    }
  }

  return new Response(JSON.stringify({ error: 'Método no permitido.' }), { status: 405, headers });
};
