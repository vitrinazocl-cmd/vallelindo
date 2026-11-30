/**
 * Webpay Plus - Return Handler & Transaction Commit (Netlify Serverless Function)
 * Comercializadora Valle Lindo
 */

const INTEGRATION_COMMERCE_CODE = '597055555532';
const INTEGRATION_API_KEY_SECRET = '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';

exports.handler = async (event, context) => {
  // Configuración de Ambiente
  const tokenWs = params.token_ws;
  const tbkToken = params.TBK_TOKEN;
  const tbkOrdenCompra = params.TBK_ORDEN_COMPRA;
  const tbkIdSesion = params.TBK_ID_SESION;

  const rawEnv = (process.env.WEBPAY_ENV || 'INTEGRATION').replace(/^["']|["']$/g, '').trim().toUpperCase();
  const isProduction = rawEnv === 'PRODUCTION' || rawEnv === 'PRODUCCION';

  // Si el token recibido comienza con '01ab' (prefijo oficial de tokens de integración de Transbank)
  // o si el ambiente no es producción, se usan SIEMPRE las credenciales de integración de Transbank.
  const isIntegrationToken = (tokenWs && tokenWs.startsWith('01ab')) || (tbkToken && tbkToken.startsWith('01ab'));
  const useIntegration = isIntegrationToken || !isProduction;

  const commerceCode = useIntegration 
    ? INTEGRATION_COMMERCE_CODE 
    : (process.env.WEBPAY_COMMERCE_CODE || '').replace(/^["']|["']$/g, '').trim();

  const apiKeySecret = useIntegration 
    ? INTEGRATION_API_KEY_SECRET 
    : (process.env.WEBPAY_API_KEY_SECRET || '').replace(/^["']|["']$/g, '').trim();

  const host = useIntegration 
    ? 'https://webpay3gint.transbank.cl' 
    : 'https://webpay3g.transbank.cl';

  // Base URL para redirección al frontend
  const origin = event.headers['origin'] || 
                 (event.headers['x-forwarded-proto'] && event.headers['host'] 
                   ? `${event.headers['x-forwarded-proto']}://${event.headers['host']}` 
                   : 'https://www.vallelindo.cl');

  // Parsear parámetros desde query string o cuerpo POST (application/x-www-form-urlencoded o JSON)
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
  const tokenWs = params.token_ws;
  const tbkToken = params.TBK_TOKEN;
  const tbkOrdenCompra = params.TBK_ORDEN_COMPRA;
  const tbkIdSesion = params.TBK_ID_SESION;

  console.log('Webpay Return recibido con params:', {
    tokenWs: tokenWs ? `${tokenWs.slice(0, 10)}...` : null,
    tbkToken: tbkToken ? `${tbkToken.slice(0, 10)}...` : null,
    tbkOrdenCompra
  });

  // Función helper para construir respuesta con redirección 303 + fallback HTML
  const buildRedirectResponse = (targetUrl) => {
    return {
      statusCode: 303,
      headers: {
        'Location': targetUrl,
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      },
      body: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Redirigiendo a Comercializadora Valle Lindo...</title>
  <meta http-equiv="refresh" content="0;url=${targetUrl}">
  <script>window.location.replace('${targetUrl}');</script>
</head>
<body style="font-family: sans-serif; text-align: center; padding: 40px;">
  <h2>Procesando el resultado de su pago con Webpay...</h2>
  <p>Si no es redirigido automáticamente en unos segundos, <a href="${targetUrl}">haga clic aquí</a>.</p>
</body>
</html>`
    };
  };

  // CASO 1: Transacción anulada o cancelada por el usuario en el formulario de Webpay
  // Según normativa Transbank: cuando viene TBK_TOKEN o TBK_ORDEN_COMPRA sin token_ws, la transacción fue cancelada
  if (!tokenWs && (tbkToken || tbkOrdenCompra)) {
    console.log('Transacción Webpay anulada por el usuario:', { tbkOrdenCompra, tbkIdSesion });
    const targetUrl = `${origin}/comprobante.html?status=aborted&order=${encodeURIComponent(tbkOrdenCompra || '')}`;
    return buildRedirectResponse(targetUrl);
  }

  // CASO 2: Sin token alguno (invocación inválida)
  if (!tokenWs) {
    console.warn('Webpay Return invocado sin token_ws ni TBK_TOKEN');
    const targetUrl = `${origin}/comprobante.html?status=error&message=${encodeURIComponent('No se recibió el token de la transacción.')}`;
    return buildRedirectResponse(targetUrl);
  }

  // CASO 3: Flujo normal -> Confirmar (Commit) la transacción con Transbank
  try {
    const commitUrl = `${host}/rswebpaytransaction/api/webpay/v1.0/transactions/${tokenWs}`;
    console.log(`Ejecutando COMMIT en Transbank: ${commitUrl}`);

    const response = await fetch(commitUrl, {
      method: 'PUT',
      headers: {
        'Tbk-Api-Key-Id': commerceCode,
        'Tbk-Api-Key-Secret': apiKeySecret,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    console.log('Resultado del commit de Transbank:', data);

    // Evaluar estado de autorización
    // response_code == 0 indica APROBADA
    if (response.ok && data.response_code === 0 && data.status === 'AUTHORIZED') {
      const targetUrl = `${origin}/comprobante.html?status=approved` +
        `&order=${encodeURIComponent(data.buy_order || '')}` +
        `&amount=${encodeURIComponent(data.amount || 0)}` +
        `&auth=${encodeURIComponent(data.authorization_code || '')}` +
        `&card=${encodeURIComponent(data.card_detail?.card_number || '')}` +
        `&type=${encodeURIComponent(data.payment_type_code || '')}` +
        `&shares=${encodeURIComponent(data.installments_number || 0)}` +
        `&shares_amount=${encodeURIComponent(data.installments_amount || 0)}` +
        `&date=${encodeURIComponent(data.transaction_date || '')}` +
        `&vci=${encodeURIComponent(data.vci || '')}` +
        `&token=${encodeURIComponent(tokenWs)}`;

      return buildRedirectResponse(targetUrl);
    } else {
      // Rechazada por el emisor o por validaciones
      const targetUrl = `${origin}/comprobante.html?status=rejected` +
        `&order=${encodeURIComponent(data.buy_order || tbkOrdenCompra || '')}` +
        `&code=${encodeURIComponent(data.response_code ?? -1)}` +
        `&amount=${encodeURIComponent(data.amount || 0)}`;

      return buildRedirectResponse(targetUrl);
    }
  } catch (err) {
    console.error('Error durante commit en Transbank:', err);
    const targetUrl = `${origin}/comprobante.html?status=error&message=${encodeURIComponent(err.message)}`;
    return buildRedirectResponse(targetUrl);
  }
};
