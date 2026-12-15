/**
 * Utilidades compartidas de Webpay Plus, validación de catálogo y respaldo en Netlify Blobs.
 * Comercializadora Valle Lindo SpA
 */

import crypto from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { CATALOG_PRODUCTS } from './catalog-data.mjs';

export const INTEGRATION_COMMERCE_CODE = '597055555532';
export const INTEGRATION_API_KEY_SECRET = '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
export const TRANSBANK_API_VERSION = 'v1.2';
export const FETCH_TIMEOUT_MS = 15000;

export const MIN_ORDER_AMOUNT = 30000;
export const FREE_SHIPPING_THRESHOLD = 299990;
export const SHIPPING_FLAT = 3990;
export const SHIPPING_RETIRO_TIENDA = 0;

export const ALLOWED_COUPONS = {
  BIENVENIDAB2B: 0.10,
  PIZZA2026: 0.05,
  VALLELINDO: 0.08
};

export const DEFAULT_ADMIN_PASS_HASH = 'f94f9958e4d3db261e4fa7fc7c6a9563ef27c59ec5e8e819b5d2da3045d4750e';

const PRODUCT_BY_ID = new Map();
const PRODUCT_BY_SLUG = new Map();
for (const p of CATALOG_PRODUCTS) {
  PRODUCT_BY_ID.set(p.id, p);
  if (p.slug) PRODUCT_BY_SLUG.set(p.slug, p);
}

export function isCheeseBarProduct(product) {
  if (!product) return false;
  if (product.storePickupOnly) return true;
  const isCheese =
    product.category === 'quesos' ||
    (Array.isArray(product.categories) && product.categories.includes('quesos')) ||
    String(product.categoryName || '').toLowerCase().includes('queso') ||
    String(product.name || '').toLowerCase().includes('queso');
  if (!isCheese) return false;
  const haystack = [
    product.id,
    product.slug,
    product.name,
    product.unit,
    product.shortDescription,
    ...(Array.isArray(product.tags) ? product.tags : [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return /\bbarra\b/.test(haystack);
}

export function getEnv(name) {
  let raw = '';
  try {
    if (typeof Netlify !== 'undefined' && Netlify.env && typeof Netlify.env.get === 'function') {
      raw = Netlify.env.get(name) || '';
    }
  } catch (_) {
    // Fallback a process.env
  }
  if (!raw && typeof process !== 'undefined' && process.env) {
    raw = process.env[name] || '';
  }
  return String(raw).replace(/^["']|["']$/g, '').trim();
}

export function getWebpayConfig() {
  const rawEnv = (getEnv('WEBPAY_ENV') || 'INTEGRATION').toUpperCase();
  const isProduction = rawEnv === 'PRODUCTION' || rawEnv === 'PRODUCCION';

  const commerceCode = isProduction
    ? getEnv('WEBPAY_COMMERCE_CODE')
    : INTEGRATION_COMMERCE_CODE;

  const apiKeySecret = isProduction
    ? getEnv('WEBPAY_API_KEY_SECRET')
    : INTEGRATION_API_KEY_SECRET;

  const host = isProduction
    ? 'https://webpay3g.transbank.cl'
    : 'https://webpay3gint.transbank.cl';

  return {
    isProduction,
    environment: isProduction ? 'PRODUCTION' : 'INTEGRATION',
    commerceCode,
    apiKeySecret,
    host
  };
}

export function isAllowedOrigin(origin) {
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

export function buildCorsHeaders(req, methods = 'GET, POST, OPTIONS') {
  const reqOrigin = (req.headers.get('origin') || '').trim();
  const corsOrigin = isAllowedOrigin(reqOrigin) ? reqOrigin : 'https://vallelindo.cl';
  return {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Auth',
    'Access-Control-Allow-Methods': methods,
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
}

/**
 * Determina el origen propio del comercio.
 * NUNCA usa el header Origin (en el retorno de Webpay corresponde a Transbank).
 */
export function getSafeSiteOrigin(req) {
  const forwardedHost = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '').split(',')[0].trim();
  if (forwardedHost && /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(forwardedHost)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(forwardedHost);
    const rawProto = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
    const proto = (rawProto === 'http' || rawProto === 'https') ? rawProto : (isLocal ? 'http' : 'https');
    return `${proto}://${forwardedHost}`;
  }

  try {
    const url = new URL(req.url);
    if (url.origin && url.origin !== 'null') return url.origin;
  } catch (_) {
    // Fallback
  }

  const envUrl = getEnv('SITE_URL') || getEnv('URL');
  if (envUrl && /^https?:\/\/[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(envUrl)) {
    return envUrl;
  }

  return 'https://vallelindo.cl';
}

export function resolveSafeReturnUrl(requestedReturnUrl, siteOrigin) {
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

export function cleanString(val, maxLen = 180) {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export function sanitizeBuyOrder(raw) {
  return cleanString(raw, 40).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 26);
}

export function sanitizeCustomer(raw) {
  if (!raw || typeof raw !== 'object') return null;
  return {
    name: cleanString(raw.name || raw.clientName || '', 120),
    phone: cleanString(raw.phone || raw.clientPhone || '', 40),
    email: cleanString(raw.email || raw.clientEmail || '', 120),
    address: cleanString(raw.address || raw.clientAddress || '', 180),
    comuna: cleanString(raw.comuna || raw.clientComuna || '', 80),
    region: cleanString(raw.region || raw.clientRegion || '', 80)
  };
}

export function sanitizeBilling(raw, docTypeRaw) {
  const docType = String(docTypeRaw || 'BOLETA').toUpperCase() === 'FACTURA' ? 'FACTURA' : 'BOLETA';
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    docType,
    rut: docType === 'FACTURA' ? cleanString(src.rut || src.clientRut || '', 25) : '',
    razonSocial: docType === 'FACTURA' ? cleanString(src.razonSocial || src.clientRazonSocial || '', 140) : '',
    giro: docType === 'FACTURA' ? cleanString(src.giro || src.clientGiro || '', 140) : ''
  };
}

function isWholePackageProduct(product) {
  return Boolean(
    product &&
    product.pricePerUnitLabel === '/ kg' &&
    product.pieceWeightKg &&
    product.pieceWeightKg > 1 &&
    product.piecePrice
  );
}

function calculateUnitPrice(product, qty) {
  const isWholePkg = isWholePackageProduct(product);
  const tierQty = isWholePkg ? qty * product.pieceWeightKg : qty;

  let baseKgPrice = product.price;
  if (product.wholesaleTiers && product.wholesaleTiers.length > 0) {
    const sorted = [...product.wholesaleTiers].sort((a, b) => b.minQty - a.minQty);
    for (const tier of sorted) {
      if (tierQty >= tier.minQty) {
        baseKgPrice = tier.price;
        break;
      }
    }
  }

  if (isWholePkg) {
    if (baseKgPrice === product.price && product.piecePrice) {
      return product.piecePrice;
    }
    return Math.round(baseKgPrice * product.pieceWeightKg);
  }
  return baseKgPrice;
}

export function formatCLP(val) {
  return '$' + Math.round(Number(val) || 0).toLocaleString('es-CL');
}

/**
 * Recalcula precios, escalas mayoristas, cupones y despacho exclusivamente con el catálogo del servidor.
 * Impide cualquier manipulación de montos desde el navegador.
 */
export function calculateOrderFromCatalog(rawItems, rawShippingType, rawCoupon) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return { ok: false, error: 'El pedido debe incluir al menos un producto válido del catálogo.' };
  }

  if (rawItems.length > 100) {
    return { ok: false, error: 'El pedido supera el máximo permitido de líneas de productos.' };
  }

  // Agrupar por producto para calcular correctamente el tramo mayorista
  const qtyByProductId = new Map();
  for (const entry of rawItems) {
    const idOrSlug = cleanString(entry?.id || entry?.productId || entry?.slug || '', 120);
    const product = PRODUCT_BY_ID.get(idOrSlug) || PRODUCT_BY_SLUG.get(idOrSlug);
    if (!product) {
      return { ok: false, error: `Producto no reconocido en el catálogo oficial: ${idOrSlug || 'desconocido'}.` };
    }
    if (isCheeseBarProduct(product)) {
      return {
        ok: false,
        error: `El producto "${product.name}" (queso por barra) solo se puede pagar de forma presencial en caja del local o al repartidor del delivery, no por Webpay.`
      };
    }
    const qty = parseInt(entry?.quantity, 10);
    if (!Number.isInteger(qty) || qty < 1 || qty > 9999) {
      return { ok: false, error: `Cantidad inválida para el producto ${product.name}.` };
    }
    qtyByProductId.set(product.id, (qtyByProductId.get(product.id) || 0) + qty);
  }

  const normalizedItems = [];
  let rawSubtotal = 0;
  let originalTotal = 0;

  for (const [productId, quantity] of qtyByProductId.entries()) {
    const product = PRODUCT_BY_ID.get(productId);
    const unitPrice = calculateUnitPrice(product, quantity);
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      return { ok: false, error: `El producto "${product.name}" solo está disponible para cotización y no para compra directa.` };
    }
    const lineTotal = unitPrice * quantity;
    const origUnitPrice = isWholePackageProduct(product)
      ? Math.round((product.originalPrice || product.price) * product.pieceWeightKg)
      : (product.originalPrice || unitPrice);
    rawSubtotal += lineTotal;
    originalTotal += origUnitPrice * quantity;
    normalizedItems.push({
      id: product.id,
      name: product.name,
      quantity,
      unitPrice,
      total: lineTotal
    });
  }

  const cleanCoupon = cleanString(rawCoupon || '', 40).toUpperCase();
  const discountRate = Object.prototype.hasOwnProperty.call(ALLOWED_COUPONS, cleanCoupon)
    ? ALLOWED_COUPONS[cleanCoupon]
    : 0;
  const appliedCoupon = discountRate > 0 ? cleanCoupon : '';
  const discountAmt = Math.round(rawSubtotal * discountRate);
  const subtotal = Math.max(0, rawSubtotal - discountAmt);
  const savings = Math.max(0, originalTotal - subtotal);

  const shippingType = rawShippingType === 'retiro_tienda'
    ? 'retiro_tienda'
    : 'despacho';
  const isStorePickup = shippingType === 'retiro_tienda';

  if (subtotal <= 0) {
    return {
      ok: false,
      error: 'El total del pedido debe ser mayor a $0.'
    };
  }

  if (!isStorePickup && subtotal < MIN_ORDER_AMOUNT) {
    return {
      ok: false,
      error: `El pedido mínimo para despacho a domicilio es de ${formatCLP(MIN_ORDER_AMOUNT)}. Subtotal calculado: ${formatCLP(subtotal)}. Para compras sin mínimo selecciona Retiro en Local / Tienda.`
    };
  }

  const isFreeShipping = subtotal > FREE_SHIPPING_THRESHOLD;
  const shipping = isStorePickup
    ? SHIPPING_RETIRO_TIENDA
    : isFreeShipping
      ? 0
      : SHIPPING_FLAT;
  const total = subtotal + shipping;
  const shipDetail = isStorePickup
    ? 'Retiro en Local / Tienda — GRATIS ($0 · Sin mínimo de compra)'
    : isFreeShipping
      ? 'GRATIS (Pedido sobre $299.990)'
      : `${formatCLP(shipping)} (Despacho a domicilio · Tarifa única)`;

  return {
    ok: true,
    items: normalizedItems,
    rawSubtotal,
    coupon: appliedCoupon,
    discountRate,
    discountAmt,
    subtotal,
    savings,
    shippingType,
    isStorePickup,
    isFreeShipping,
    shipping,
    shipDetail,
    total
  };
}

export function getOrdersStore(isProduction) {
  const storeName = isProduction ? 'vallelindo-orders-prod' : 'vallelindo-orders-dev';
  return getStore({ name: storeName, consistency: 'strong' });
}

export async function saveOrderRecord(isProduction, buyOrder, record) {
  try {
    const store = getOrdersStore(isProduction);
    await store.setJSON(`orders/${buyOrder}`, record, {
      metadata: {
        status: record.status || 'PENDING',
        paymentMethod: record.paymentMethod || 'WEBPAY',
        total: record.total || 0,
        createdAt: record.createdAt || new Date().toISOString()
      }
    });
    return true;
  } catch (err) {
    console.warn('[Blobs] No se pudo guardar la orden:', buyOrder, err?.message || err);
    return false;
  }
}

export async function getOrderRecord(isProduction, buyOrder) {
  if (!buyOrder) return null;
  try {
    const store = getOrdersStore(isProduction);
    return await store.get(`orders/${buyOrder}`, { type: 'json' });
  } catch (err) {
    console.warn('[Blobs] No se pudo leer la orden:', buyOrder, err?.message || err);
    return null;
  }
}

export async function updateOrderRecord(isProduction, buyOrder, patch) {
  if (!buyOrder) return null;
  try {
    const store = getOrdersStore(isProduction);
    const existing = await store.get(`orders/${buyOrder}`, { type: 'json' });
    const updated = {
      ...(existing || { orderNum: buyOrder, createdAt: new Date().toISOString() }),
      ...patch,
      updatedAt: new Date().toISOString()
    };
    await store.setJSON(`orders/${buyOrder}`, updated, {
      metadata: {
        status: updated.status || 'UPDATED',
        paymentMethod: updated.paymentMethod || 'WEBPAY',
        total: updated.total || 0,
        createdAt: updated.createdAt || updated.updatedAt
      }
    });
    return updated;
  } catch (err) {
    console.warn('[Blobs] No se pudo actualizar la orden:', buyOrder, err?.message || err);
    return null;
  }
}

export async function linkTokenToOrder(isProduction, token, buyOrder) {
  if (!token || !buyOrder) return false;
  try {
    const store = getOrdersStore(isProduction);
    await store.setJSON(`tokens/${token}`, { buyOrder, createdAt: new Date().toISOString() });
    return true;
  } catch (err) {
    console.warn('[Blobs] No se pudo vincular token a orden:', buyOrder, err?.message || err);
    return false;
  }
}

export async function resolveOrderByToken(isProduction, token) {
  if (!token) return '';
  try {
    const store = getOrdersStore(isProduction);
    const link = await store.get(`tokens/${token}`, { type: 'json' });
    return link?.buyOrder || '';
  } catch (err) {
    console.warn('[Blobs] No se pudo resolver orden por token:', err?.message || err);
    return '';
  }
}

export function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminHeader(req) {
  const provided = (req.headers.get('x-admin-auth') || '').trim().toLowerCase();
  const expected = (getEnv('ADMIN_PASS_HASH') || DEFAULT_ADMIN_PASS_HASH).toLowerCase();
  return Boolean(provided && expected && timingSafeEqualStr(provided, expected));
}
