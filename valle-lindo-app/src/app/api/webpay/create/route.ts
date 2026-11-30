import { NextRequest, NextResponse } from "next/server";

const INTEGRATION_COMMERCE_CODE = "597055555532";
const INTEGRATION_API_KEY_SECRET = "579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { buyOrder, sessionId, amount, returnUrl } = body;

    if (!buyOrder || !amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Faltan parámetros requeridos: buyOrder y amount (> 0)." },
        { status: 400 }
      );
    }

    const env = process.env.WEBPAY_ENV || "INTEGRATION";
    const isProduction = env.toUpperCase() === "PRODUCTION";

    const commerceCode = process.env.WEBPAY_COMMERCE_CODE || (isProduction ? "" : INTEGRATION_COMMERCE_CODE);
    const apiKeySecret = process.env.WEBPAY_API_KEY_SECRET || (isProduction ? "" : INTEGRATION_API_KEY_SECRET);

    if (!commerceCode || !apiKeySecret) {
      return NextResponse.json(
        { error: "Credenciales de Webpay no configuradas." },
        { status: 500 }
      );
    }

    const host = isProduction
      ? "https://webpay3g.transbank.cl"
      : "https://webpay3gint.transbank.cl";

    const origin = req.nextUrl.origin || "https://www.vallelindo.cl";
    const finalReturnUrl = returnUrl || `${origin}/api/webpay/return`;

    const tbkBody = {
      buy_order: String(buyOrder).slice(0, 26),
      session_id: String(sessionId || `SES-${Date.now()}`).slice(0, 61),
      amount: Math.round(Number(amount)),
      return_url: finalReturnUrl,
    };

    const response = await fetch(`${host}/rswebpaytransaction/api/webpay/v1.0/transactions`, {
      method: "POST",
      headers: {
        "Tbk-Api-Key-Id": commerceCode,
        "Tbk-Api-Key-Secret": apiKeySecret,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tbkBody),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error_message || "Error al iniciar Webpay Plus", details: data },
        { status: response.status }
      );
    }

    return NextResponse.json({
      token: data.token,
      url: data.url,
      buyOrder: tbkBody.buy_order,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
