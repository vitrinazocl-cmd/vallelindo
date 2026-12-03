import { NextRequest, NextResponse } from "next/server";

const INTEGRATION_COMMERCE_CODE = "597055555532";
const INTEGRATION_API_KEY_SECRET = "579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C";
const TRANSBANK_API_VERSION = "v1.2";
const FETCH_TIMEOUT_MS = 15000;

function sanitizeEnv(val?: string): string {
  return (val || "").replace(/^["']|["']$/g, "").trim();
}

function getSafeSiteOrigin(req: NextRequest): string {
  const rawHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(",")[0].trim();
  if (rawHost && /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost);
    const rawProto = (req.headers.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
    const proto = rawProto === "http" || rawProto === "https" ? rawProto : isLocal ? "http" : "https";
    return `${proto}://${rawHost}`;
  }
  const envUrl = sanitizeEnv(process.env.SITE_URL || process.env.URL);
  if (envUrl && /^https?:\/\/[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(envUrl)) {
    return envUrl;
  }
  return req.nextUrl.origin || "https://www.vallelindo.cl";
}

function resolveSafeReturnUrl(requestedReturnUrl: unknown, siteOrigin: string): string {
  const fallback = `${siteOrigin}/api/webpay/return`;
  if (!requestedReturnUrl || typeof requestedReturnUrl !== "string") {
    return fallback;
  }
  try {
    const parsed = new URL(requestedReturnUrl);
    if (parsed.origin === siteOrigin && parsed.pathname === "/api/webpay/return") {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch {
    // Fallback seguro
  }
  return fallback;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido." }, { status: 400 });
  }

  try {
    const { buyOrder, sessionId, amount, returnUrl } = body || {};
    const cleanBuyOrder = typeof buyOrder === "string"
      ? buyOrder.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 26)
      : "";
    const numericAmount = Number(amount);
    const roundedAmount = Math.round(numericAmount);

    if (!cleanBuyOrder || !Number.isFinite(numericAmount) || roundedAmount <= 0) {
      return NextResponse.json(
        { error: "Faltan parámetros válidos: buyOrder (alfanumérico) y amount (número > 0)." },
        { status: 400 }
      );
    }

    const rawEnv = sanitizeEnv(process.env.WEBPAY_ENV || "INTEGRATION").toUpperCase();
    const isProduction = rawEnv === "PRODUCTION" || rawEnv === "PRODUCCION";

    // En modo integración se usan SIEMPRE las credenciales oficiales de prueba de Transbank
    const commerceCode = isProduction
      ? sanitizeEnv(process.env.WEBPAY_COMMERCE_CODE)
      : INTEGRATION_COMMERCE_CODE;
    const apiKeySecret = isProduction
      ? sanitizeEnv(process.env.WEBPAY_API_KEY_SECRET)
      : INTEGRATION_API_KEY_SECRET;

    if (!commerceCode || !apiKeySecret) {
      return NextResponse.json(
        { error: "Credenciales productivas de Webpay no configuradas en el servidor." },
        { status: 500 }
      );
    }

    const host = isProduction
      ? "https://webpay3g.transbank.cl"
      : "https://webpay3gint.transbank.cl";

    const siteOrigin = getSafeSiteOrigin(req);
    const finalReturnUrl = resolveSafeReturnUrl(returnUrl, siteOrigin);
    const cleanSessionId = String(sessionId || `SES-${Date.now()}`)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 61) || `SES-${Date.now()}`;

    const tbkBody = {
      buy_order: cleanBuyOrder,
      session_id: cleanSessionId,
      amount: roundedAmount,
      return_url: finalReturnUrl,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response: Response;
    let rawText = "";
    try {
      response = await fetch(`${host}/rswebpaytransaction/api/webpay/${TRANSBANK_API_VERSION}/transactions`, {
        method: "POST",
        headers: {
          "Tbk-Api-Key-Id": commerceCode,
          "Tbk-Api-Key-Secret": apiKeySecret,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tbkBody),
        signal: controller.signal,
      });
      rawText = await response.text();
    } finally {
      clearTimeout(timeoutId);
    }

    let data: Record<string, unknown> = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = { error_message: `Respuesta no válida de Transbank (HTTP ${response.status})` };
    }

    if (!response.ok || !data.token || !data.url) {
      const errorMsg = response.status === 401
        ? `Transbank rechazó la autenticación (401 Not Authorized) en ambiente ${isProduction ? "Producción" : "Integración"}.`
        : (typeof data.error_message === "string" ? data.error_message : "Error al iniciar Webpay Plus");
      return NextResponse.json(
        { error: errorMsg, environment: isProduction ? "PRODUCTION" : "INTEGRATION" },
        { status: response.status >= 400 ? response.status : 502 }
      );
    }

    return NextResponse.json({
      token: data.token,
      url: data.url,
      buyOrder: tbkBody.buy_order,
      environment: isProduction ? "PRODUCTION" : "INTEGRATION",
    });
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: isTimeout
          ? "Tiempo de espera agotado al conectar con Transbank Webpay."
          : "Error interno al inicializar el pago con Webpay.",
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
