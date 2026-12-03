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

function redirectToComprobante(origin: string, params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && String(v) !== "") {
      query.set(k, String(v));
    }
  }
  return NextResponse.redirect(new URL(`/comprobante?${query.toString()}`, origin), 303);
}

async function handleReturn(req: NextRequest) {
  const origin = getSafeSiteOrigin(req);

  let tokenWs = (req.nextUrl.searchParams.get("token_ws") || "").trim();
  let tbkToken = (req.nextUrl.searchParams.get("TBK_TOKEN") || "").trim();
  let tbkOrdenCompra = (req.nextUrl.searchParams.get("TBK_ORDEN_COMPRA") || "").trim();
  let tbkIdSesion = (req.nextUrl.searchParams.get("TBK_ID_SESION") || "").trim();

  if (req.method === "POST") {
    try {
      const contentType = req.headers.get("content-type") || "";
      if (contentType.includes("json")) {
        const json = await req.json();
        tokenWs = String(json.token_ws || tokenWs).trim();
        tbkToken = String(json.TBK_TOKEN || tbkToken).trim();
        tbkOrdenCompra = String(json.TBK_ORDEN_COMPRA || tbkOrdenCompra).trim();
        tbkIdSesion = String(json.TBK_ID_SESION || tbkIdSesion).trim();
      } else {
        const rawText = await req.text();
        const search = new URLSearchParams(rawText);
        tokenWs = (search.get("token_ws") || tokenWs).trim();
        tbkToken = (search.get("TBK_TOKEN") || tbkToken).trim();
        tbkOrdenCompra = (search.get("TBK_ORDEN_COMPRA") || tbkOrdenCompra).trim();
        tbkIdSesion = (search.get("TBK_ID_SESION") || tbkIdSesion).trim();
      }
    } catch {
      console.warn("No se pudo leer cuerpo POST en Next.js return handler");
    }
  }

  // ESCENARIO 4 Transbank: Error en formulario (token_ws y TBK_TOKEN simultáneos -> NO hacer commit)
  if (tokenWs && tbkToken) {
    return redirectToComprobante(origin, {
      status: "error",
      order: tbkOrdenCompra,
      message: "Ocurrió un error durante el proceso de pago en Webpay. No se realizó ningún cargo.",
    });
  }

  // ESCENARIO 2 Transbank: Cancelado por el usuario
  if (!tokenWs && tbkToken) {
    return redirectToComprobante(origin, {
      status: "aborted",
      order: tbkOrdenCompra,
    });
  }

  // ESCENARIO 3 Transbank: Timeout en formulario (>10 min)
  if (!tokenWs && !tbkToken && (tbkOrdenCompra || tbkIdSesion)) {
    return redirectToComprobante(origin, {
      status: "timeout",
      order: tbkOrdenCompra,
    });
  }

  // Sin token
  if (!tokenWs) {
    return redirectToComprobante(origin, {
      status: "error",
      message: "No se recibió el token de la transacción.",
    });
  }

  // Validar formato seguro de token
  if (!/^[a-zA-Z0-9_-]{10,128}$/.test(tokenWs)) {
    return redirectToComprobante(origin, {
      status: "error",
      message: "El token de transacción recibido no es válido.",
    });
  }

  // ESCENARIO 1 Transbank: Commit de la transacción
  try {
    const rawEnv = sanitizeEnv(process.env.WEBPAY_ENV || "INTEGRATION").toUpperCase();
    const isProduction = rawEnv === "PRODUCTION" || rawEnv === "PRODUCCION";

    const commerceCode = isProduction
      ? sanitizeEnv(process.env.WEBPAY_COMMERCE_CODE)
      : INTEGRATION_COMMERCE_CODE;
    const apiKeySecret = isProduction
      ? sanitizeEnv(process.env.WEBPAY_API_KEY_SECRET)
      : INTEGRATION_API_KEY_SECRET;
    const host = isProduction
      ? "https://webpay3g.transbank.cl"
      : "https://webpay3gint.transbank.cl";

    if (!commerceCode || !apiKeySecret) {
      return redirectToComprobante(origin, {
        status: "error",
        message: "Configuración de pasarela incompleta en el servidor.",
      });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    let response: Response;
    let rawText = "";
    try {
      response = await fetch(
        `${host}/rswebpaytransaction/api/webpay/${TRANSBANK_API_VERSION}/transactions/${encodeURIComponent(tokenWs)}`,
        {
          method: "PUT",
          headers: {
            "Tbk-Api-Key-Id": commerceCode,
            "Tbk-Api-Key-Secret": apiKeySecret,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
        }
      );
      rawText = await response.text();
    } finally {
      clearTimeout(timeoutId);
    }

    let data: Record<string, any> = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = { error_message: `Respuesta inesperada de Transbank (HTTP ${response.status})` };
    }

    if (response.ok && data.response_code === 0 && data.status === "AUTHORIZED") {
      return redirectToComprobante(origin, {
        status: "approved",
        order: data.buy_order || "",
        amount: data.amount || 0,
        auth: data.authorization_code || "",
        card: data.card_detail?.card_number || "",
        type: data.payment_type_code || "",
        shares: data.installments_number || 0,
        shares_amount: data.installments_amount || 0,
        date: data.transaction_date || "",
        vci: data.vci || "",
      });
    }

    if (!response.ok && data.response_code === undefined) {
      return redirectToComprobante(origin, {
        status: "error",
        order: data.buy_order || tbkOrdenCompra || "",
        message: data.error_message || "No fue posible confirmar la transacción con Transbank.",
      });
    }

    return redirectToComprobante(origin, {
      status: "rejected",
      order: data.buy_order || tbkOrdenCompra || "",
      code: data.response_code ?? -1,
      amount: data.amount || 0,
    });
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    return redirectToComprobante(origin, {
      status: "error",
      order: tbkOrdenCompra,
      message: isTimeout
        ? "Tiempo de espera agotado al confirmar el pago con Transbank."
        : "Error de comunicación al confirmar la transacción.",
    });
  }
}

export async function POST(req: NextRequest) {
  return handleReturn(req);
}

export async function GET(req: NextRequest) {
  return handleReturn(req);
}
