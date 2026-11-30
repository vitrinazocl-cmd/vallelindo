/**
 * Webpay Plus - Create Transaction (Netlify Serverless Function)
 * Comercializadora Valle Lindo
 */

const INTEGRATION_COMMERCE_CODE = '597055555532';
const INTEGRATION_API_KEY_SECRET = '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';

exports.handler = async (event, context) => {
  // CORS Headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido. Utilice POST.' })
    };
  }

  try {
    const payload = JSON.parse(event.body || '{}');
    const { buyOrder, sessionId, amount, returnUrl } = payload;

    if (!buyOrder || !amount || Number(amount) <= 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Faltan parámetros requeridos: buyOrder y amount (> 0).' })
      };
    }

    // Configuración de Ambiente (Producción vs Integración)
    const env = process.env.WEBPAY_ENV || 'INTEGRATION';
    const isProduction = env.toUpperCase() === 'PRODUCTION';

    const commerceCode = process.env.WEBPAY_COMMERCE_CODE || (isProduction ? '' : INTEGRATION_COMMERCE_CODE);
    const apiKeySecret = process.env.WEBPAY_API_KEY_SECRET || (isProduction ? '' : INTEGRATION_API_KEY_SECRET);

    if (!commerceCode || !apiKeySecret) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: 'Credenciales de Webpay no configuradas en el servidor. Revise WEBPAY_COMMERCE_CODE y WEBPAY_API_KEY_SECRET.'
        })
      };
    }

    const host = isProduction
      ? 'https://webpay3g.transbank.cl'
      : 'https://webpay3gint.transbank.cl';

    // Determinar la URL de retorno si no viene especificada
    let finalReturnUrl = returnUrl;
    if (!finalReturnUrl) {
      const origin = event.headers['origin'] || 
                     (event.headers['x-forwarded-proto'] && event.headers['host'] 
                       ? `${event.headers['x-forwarded-proto']}://${event.headers['host']}` 
                       : 'https://www.vallelindo.cl');
      finalReturnUrl = `${origin}/api/webpay-return`;
    }

    const tbkBody = {
      buy_order: String(buyOrder).slice(0, 26),
      session_id: String(sessionId || `SES-${Date.now()}`).slice(0, 61),
      amount: Math.round(Number(amount)),
      return_url: finalReturnUrl
    };

    const response = await fetch(`${host}/rswebpaytransaction/api/webpay/v1.0/transactions`, {
      method: 'POST',
      headers: {
        'Tbk-Api-Key-Id': commerceCode,
        'Tbk-Api-Key-Secret': apiKeySecret,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(tbkBody)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Error de Transbank Webpay create:', data);
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: data.error_message || 'Error al iniciar transacción en Webpay Plus',
          details: data
        })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        token: data.token,
        url: data.url,
        buyOrder: tbkBody.buy_order
      })
    };
  } catch (err) {
    console.error('Excepción en webpay-create:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Error interno del servidor', message: err.message })
    };
  }
};
