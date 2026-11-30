import { NextRequest, NextResponse } from "next/server";

const INTEGRATION_COMMERCE_CODE = "597055555532";
const INTEGRATION_API_KEY_SECRET = "579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C";

async function handleReturn(req: NextRequest) {
  const origin = req.nextUrl.origin || "https://www.vallelindo.cl";

  let tokenWs = req.nextUrl.searchParams.get("token_ws");
  let tbkToken = req.nextUrl.searchParams.get("TBK_TOKEN");
  let tbkOrdenCompra = req.nextUrl.searchParams.get("TBK_ORDEN_COMPRA");

  if (req.method === "POST") {
    try {
      const contentType = req.headers.get("content-type") || "";
      if (contentType.includes("form")) {
        const formData = await req.formData();
        tokenWs = (formData.get("token_ws") as string) || tokenWs;
        tbkToken = (formData.get("TBK_TOKEN") as string) || tbkToken;
        tbkOrdenCompra = (formData.get("TBK_ORDEN_COMPRA") as string) || tbkOrdenCompra;
      } else {
        const json = await req.json();
        tokenWs = json.token_ws || tokenWs;
        tbkToken = json.TBK_TOKEN || tbkToken;
        tbkOrdenCompra = json.TBK_ORDEN_COMPRA || tbkOrdenCompra;
      }
    } catch (e) {
      console.warn("No se pudo leer cuerpo POST en Next.js return handler");
    }
  }

  // Cancelado por el usuario
  if (!tokenWs && (tbkToken || tbkOrdenCompra)) {
    return NextResponse.redirect(
      new URL(`/comprobante?status=aborted&order=${encodeURIComponent(tbkOrdenCompra || "")}`, origin),
      303
    );
  }

  // Sin token
  if (!tokenWs) {
    return NextResponse.redirect(
      new URL(`/comprobante?status=error&message=${encodeURIComponent("No se recibió token.")}`, origin),
      303
    );
  }

  // Commit
  try {
    const env = process.env.WEBPAY_ENV || "INTEGRATION";
    const isProduction = env.toUpperCase() === "PRODUCTION";
    const commerceCode = process.env.WEBPAY_COMMERCE_CODE || (isProduction ? "" : INTEGRATION_COMMERCE_CODE);
    const apiKeySecret = process.env.WEBPAY_API_KEY_SECRET || (isProduction ? "" : INTEGRATION_API_KEY_SECRET);
    const host = isProduction ? "https://webpay3g.transbank.cl" : "https://webpay3gint.transbank.cl";

    const response = await fetch(`${host}/rswebpaytransaction/api/webpay/v1.0/transactions/${tokenWs}`, {
      method: "PUT",
      headers: {
        "Tbk-Api-Key-Id": commerceCode,
        "Tbk-Api-Key-Secret": apiKeySecret,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (response.ok && data.response_code === 0 && data.status === "AUTHORIZED") {
      const query = new URLSearchParams({
        status: "approved",
        order: data.buy_order || "",
        amount: String(data.amount || 0),
        auth: data.authorization_code || "",
        card: data.card_detail?.card_number || "",
        type: data.payment_type_code || "",
        shares: String(data.installments_number || 0),
        date: data.transaction_date || "",
        token: tokenWs,
      });
      return NextResponse.redirect(new URL(`/comprobante?${query.toString()}`, origin), 303);
    } else {
      const query = new URLSearchParams({
        status: "rejected",
        order: data.buy_order || tbkOrdenCompra || "",
        code: String(data.response_code ?? -1),
        amount: String(data.amount || 0),
      });
      return NextResponse.redirect(new URL(`/comprobante?${query.toString()}`, origin), 303);
    }
  } catch (err: any) {
    return NextResponse.redirect(
      new URL(`/comprobante?status=error&message=${encodeURIComponent(err.message)}`, origin),
      303
    );
  }
}

export async function POST(req: NextRequest) {
  return handleReturn(req);
}

export async function GET(req: NextRequest) {
  return handleReturn(req);
}
