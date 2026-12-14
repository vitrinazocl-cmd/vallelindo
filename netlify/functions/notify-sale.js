/**
 * Notificación Automática de Ventas por Correo (Netlify Serverless Function)
 * Comercializadora Valle Lindo SpA
 * Envía correo automático vía Gmail SMTP (Nodemailer) a vallelindocl@gmail.com
 */

const nodemailer = require('nodemailer');

const DEFAULT_NOTIFY_EMAIL = 'vallelindocl@gmail.com';

function sanitizeEnv(val) {
  return String(val || '').replace(/^["']|["']$/g, '').trim();
}

function getHeader(headers, name) {
  if (!headers) return '';
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return String(v || '');
  }
  return '';
}

function isAllowedOrigin(origin) {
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

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCLP(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '$0';
  return '$' + Math.round(num).toLocaleString('es-CL');
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function getPaymentStatusLabel(paymentMethod, webpay) {
  const method = String(paymentMethod || '').toUpperCase();
  if (method === 'WEBPAY' || (webpay && webpay.authCode)) {
    return 'WEBPAY PLUS (APROBADO)';
  }
  if (method === 'TRANSFERENCIA') {
    return 'TRANSFERENCIA BANCARIA (POR CONFIRMAR)';
  }
  if (method === 'CONTRAENTREGA') {
    return 'PAGO AL RETIRAR / CONTRA ENTREGA';
  }
  return method || 'PEDIDO WEB';
}

function buildSaleEmailContent(order) {
  const orderNum = String(order.orderNum || '').trim();
  const paymentLabel = getPaymentStatusLabel(order.paymentMethod, order.webpay);
  const totalFormatted = formatCLP(order.total);
  const subtotalFormatted = formatCLP(order.subtotal ?? order.total);
  const shippingFormatted = Number(order.shipping) > 0 ? formatCLP(order.shipping) : 'GRATIS ($0)';
  const isStorePickup = Boolean(order.isStorePickup || order.deliveryMode === 'RETIRO_TIENDA');
  const docType = String(order.docType || 'BOLETA').toUpperCase();
  const items = Array.isArray(order.items) ? order.items : [];
  const dateStr = order.date
    ? new Date(order.date).toLocaleString('es-CL', { timeZone: 'America/Santiago' })
    : new Date().toLocaleString('es-CL', { timeZone: 'America/Santiago' });

  const subject = `Nueva Venta #${orderNum} — ${totalFormatted} (${paymentLabel})`;

  const itemsHtml = items.length > 0
    ? items.map((item) => {
        const qty = Number(item.quantity) || 1;
        const unit = formatCLP(item.unitPrice);
        const lineTotal = formatCLP(item.total ?? (Number(item.unitPrice) * qty));
        return `
          <tr>
            <td style="padding:8px 10px;border-bottom:1px solid #eee;font-size:13px;color:#111;">${qty}x</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee;font-size:13px;color:#111;">${escapeHtml(item.name || 'Producto')}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee;font-size:13px;color:#555;text-align:right;">${unit}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee;font-size:13px;color:#111;font-weight:bold;text-align:right;">${lineTotal}</td>
          </tr>`;
      }).join('')
    : `<tr><td colspan="4" style="padding:10px;font-size:13px;color:#666;">Sin detalle de ítems adjunto</td></tr>`;

  const webpayHtml = order.webpay && order.webpay.authCode
    ? `
      <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;padding:12px;margin:16px 0;">
        <div style="font-size:12px;font-weight:bold;color:#065f46;text-transform:uppercase;margin-bottom:6px;">Comprobante Transbank Webpay Plus</div>
        <div style="font-size:13px;color:#064e3b;line-height:1.5;">
          <strong>Código Autorización:</strong> ${escapeHtml(order.webpay.authCode)}<br>
          <strong>Tarjeta:</strong> **** ${escapeHtml(order.webpay.cardNumber || '----')}<br>
          <strong>Medio:</strong> ${escapeHtml(order.webpay.paymentTypeName || order.webpay.paymentTypeCode || 'Webpay')}
        </div>
      </div>`
    : '';

  const facturaHtml = docType === 'FACTURA' && order.clientRut
    ? `
      <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:12px;margin:12px 0;">
        <div style="font-size:12px;font-weight:bold;color:#991b1b;text-transform:uppercase;margin-bottom:4px;">Datos de Facturación (RUT)</div>
        <div style="font-size:13px;color:#7f1d1d;line-height:1.5;">
          <strong>RUT:</strong> ${escapeHtml(order.clientRut)}<br>
          <strong>Razón Social:</strong> ${escapeHtml(order.clientRazonSocial || '-')}<br>
          <strong>Giro:</strong> ${escapeHtml(order.clientGiro || '-')}
        </div>
      </div>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:620px;margin:20px auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e4e4e7;">
    <div style="background:#B71C1C;color:#ffffff;padding:20px 24px;">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;opacity:0.9;">Comercializadora Valle Lindo SpA</div>
      <h1 style="margin:6px 0 0;font-size:20px;">Nueva Venta Registrada #${escapeHtml(orderNum)}</h1>
      <div style="margin-top:6px;font-size:13px;opacity:0.95;">${escapeHtml(dateStr)} • ${escapeHtml(paymentLabel)}</div>
    </div>

    <div style="padding:24px;">
      <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;padding:14px;margin-bottom:16px;">
        <div style="font-size:12px;color:#52525b;text-transform:uppercase;font-weight:bold;margin-bottom:8px;">Resumen del Pedido</div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <tr><td style="padding:3px 0;color:#52525b;">N° Orden:</td><td style="padding:3px 0;font-weight:bold;text-align:right;">#${escapeHtml(orderNum)}</td></tr>
          <tr><td style="padding:3px 0;color:#52525b;">Documento Tributario:</td><td style="padding:3px 0;font-weight:bold;text-align:right;">${escapeHtml(docType)} Electrónica</td></tr>
          <tr><td style="padding:3px 0;color:#52525b;">Medio de Pago:</td><td style="padding:3px 0;font-weight:bold;text-align:right;">${escapeHtml(paymentLabel)}</td></tr>
          <tr><td style="padding:3px 0;color:#52525b;">Subtotal Productos:</td><td style="padding:3px 0;text-align:right;">${subtotalFormatted}</td></tr>
          <tr><td style="padding:3px 0;color:#52525b;">Envío / Entrega:</td><td style="padding:3px 0;text-align:right;">${shippingFormatted}</td></tr>
          <tr><td style="padding:8px 0 0;font-size:15px;font-weight:bold;color:#111;border-top:1px solid #e4e4e7;">TOTAL:</td><td style="padding:8px 0 0;font-size:16px;font-weight:bold;color:#B71C1C;text-align:right;border-top:1px solid #e4e4e7;">${totalFormatted} CLP</td></tr>
        </table>
      </div>

      ${webpayHtml}

      <div style="background:#ffffff;border:1px solid #e4e4e7;border-radius:8px;padding:14px;margin-bottom:16px;">
        <div style="font-size:12px;color:#52525b;text-transform:uppercase;font-weight:bold;margin-bottom:8px;">Datos del Cliente y Entrega</div>
        <div style="font-size:13px;color:#18181b;line-height:1.6;">
          <strong>Nombre:</strong> ${escapeHtml(order.clientName || 'No indicado')}<br>
          <strong>Teléfono / WhatsApp:</strong> ${escapeHtml(order.clientPhone || 'No indicado')}<br>
          <strong>Correo Cliente:</strong> ${escapeHtml(order.clientEmail || 'No indicado')}<br>
          <strong>Modalidad:</strong> ${isStorePickup ? 'RETIRO EN TIENDA ($0)' : 'DESPACHO A DOMICILIO'}<br>
          <strong>Dirección / Detalle:</strong> ${escapeHtml(order.clientAddress || '-')} ${order.clientComuna ? `(${escapeHtml(order.clientComuna)})` : ''}<br>
          ${order.shipDetail ? `<strong>Tarifa / Tramo:</strong> ${escapeHtml(order.shipDetail)}<br>` : ''}
          ${order.pickupNotes ? `<strong>Notas de Retiro:</strong> ${escapeHtml(order.pickupNotes)}<br>` : ''}
        </div>
      </div>

      ${facturaHtml}

      <div style="font-size:12px;color:#52525b;text-transform:uppercase;font-weight:bold;margin-bottom:8px;">Detalle de Productos (${items.length})</div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e4e4e7;border-radius:8px;overflow:hidden;">
        <thead>
          <tr style="background:#f4f4f5;text-align:left;">
            <th style="padding:8px 10px;font-size:11px;color:#52525b;">Cant.</th>
            <th style="padding:8px 10px;font-size:11px;color:#52525b;">Producto</th>
            <th style="padding:8px 10px;font-size:11px;color:#52525b;text-align:right;">P. Unit</th>
            <th style="padding:8px 10px;font-size:11px;color:#52525b;text-align:right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>
    </div>

    <div style="background:#f4f4f5;padding:14px 24px;font-size:11px;color:#71717a;text-align:center;">
      Notificación automática generada por la tienda web Comercializadora Valle Lindo SpA.
    </div>
  </div>
</body>
</html>`;

  const itemsText = items.map((i) => `- ${i.quantity || 1}x ${i.name} (${formatCLP(i.total ?? (i.unitPrice * (i.quantity || 1)))})`).join('\n');
  const text = [
    `NUEVA VENTA REGISTRADA #${orderNum}`,
    `Fecha: ${dateStr}`,
    `Estado / Pago: ${paymentLabel}`,
    `Total: ${totalFormatted} CLP`,
    `Documento: ${docType} Electrónica`,
    '',
    'DATOS DEL CLIENTE:',
    `Nombre: ${order.clientName || '-'}`,
    `Teléfono: ${order.clientPhone || '-'}`,
    `Correo: ${order.clientEmail || '-'}`,
    `Entrega: ${isStorePickup ? 'RETIRO EN TIENDA' : 'DESPACHO'} - ${order.clientAddress || '-'} ${order.clientComuna || ''}`,
    order.webpay?.authCode ? `Webpay Auth: ${order.webpay.authCode} (Tarjeta **** ${order.webpay.cardNumber || '----'})` : '',
    '',
    'PRODUCTOS:',
    itemsText || 'Sin detalle'
  ].filter(Boolean).join('\n');

  return { subject, html, text };
}

exports.handler = async (event) => {
  const reqOrigin = getHeader(event.headers, 'origin').trim();
  const corsOrigin = isAllowedOrigin(reqOrigin) ? reqOrigin : '*';

  const headers = {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  const smtpHost = sanitizeEnv(process.env.SMTP_HOST || 'smtp.gmail.com');
  const smtpPort = Number(sanitizeEnv(process.env.SMTP_PORT || '465')) || 465;
  const smtpUser = sanitizeEnv(process.env.SMTP_USER || DEFAULT_NOTIFY_EMAIL);
  // Eliminar espacios por si la Contraseña de Aplicación de Google se pegó con espacios (ej: "abcd efgh ijkl mnop")
  const smtpPass = sanitizeEnv(process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const notifyEmail = sanitizeEnv(process.env.NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL);

  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        service: 'notify-sale',
        smtpHost,
        smtpPort,
        smtpUserConfigured: Boolean(smtpUser),
        smtpPassConfigured: Boolean(smtpPass),
        recipient: notifyEmail
      })
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método no permitido. Utilice POST.' })
    };
  }

  let order;
  try {
    let rawBody = event.body || '{}';
    if (event.isBase64Encoded) {
      rawBody = Buffer.from(rawBody, 'base64').toString('utf-8');
    }
    order = JSON.parse(rawBody);
  } catch (_) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Cuerpo JSON inválido.' })
    };
  }

  if (!order || !order.orderNum) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Falta el número de orden (orderNum).' })
    };
  }

  if (!smtpUser || !smtpPass) {
    // Fallback automático sin contraseñas ni variables de entorno: FormSubmit server-side
    try {
      const totalFormatted = formatCLP(order.total);
      const paymentLabel = getPaymentStatusLabel(order.paymentMethod, order.webpay);
      const isStorePickup = Boolean(order.isStorePickup || order.deliveryMode === 'RETIRO_TIENDA');
      const items = Array.isArray(order.items) ? order.items : [];
      const itemsSummary = items
        .map((i) => `${i.quantity || 1}x ${i.name} (${formatCLP(i.total ?? (Number(i.unitPrice) * (i.quantity || 1)))})`)
        .join(' | ');

      const formPayload = {
        _subject: `Nueva Venta #${order.orderNum} — ${totalFormatted} (${paymentLabel})`,
        _template: 'table',
        _captcha: 'false',
        Orden: `#${order.orderNum}`,
        Fecha: new Date(order.date || Date.now()).toLocaleString('es-CL', { timeZone: 'America/Santiago' }),
        Medio_de_Pago: paymentLabel,
        Total: `${totalFormatted} CLP`,
        Documento: `${String(order.docType || 'BOLETA').toUpperCase()} Electrónica`,
        Cliente: order.clientName || 'No indicado',
        Telefono: order.clientPhone || 'No indicado',
        Correo_Cliente: order.clientEmail || 'No indicado',
        Modalidad_Entrega: isStorePickup ? 'RETIRO EN TIENDA ($0)' : 'DESPACHO A DOMICILIO',
        Direccion: `${order.clientAddress || '-'}${order.clientComuna ? ', ' + order.clientComuna : ''}`,
        Productos: itemsSummary || 'Ver detalle en comprobante'
      };

      if (order.webpay && order.webpay.authCode) {
        formPayload.Webpay_Autorizacion = order.webpay.authCode;
        formPayload.Webpay_Tarjeta = `**** ${order.webpay.cardNumber || '----'}`;
      }
      if (String(order.docType || '').toUpperCase() === 'FACTURA' && order.clientRut) {
        formPayload.Facturacion_RUT = `${order.clientRut} | ${order.clientRazonSocial || ''} | ${order.clientGiro || ''}`;
      }
      if (isValidEmail(order.clientEmail)) {
        formPayload._replyto = order.clientEmail.trim();
      }

      const fsRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(notifyEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Origin': 'https://www.vallelindo.cl',
          'Referer': 'https://www.vallelindo.cl/checkout.html'
        },
        body: JSON.stringify(formPayload)
      });
      const fsData = await fsRes.json().catch(() => ({}));
      if (fsRes.ok && (fsData.success === 'true' || fsData.success === true)) {
        console.log('Correo de venta enviado vía FormSubmit:', { orderNum: order.orderNum, to: notifyEmail });
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            ok: true,
            sent: true,
            provider: 'formsubmit',
            orderNum: order.orderNum,
            recipient: notifyEmail
          })
        };
      }
      console.warn('FormSubmit respondió sin éxito:', fsRes.status, fsData);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          ok: false,
          sent: false,
          provider: 'formsubmit',
          error: fsData.message || 'FormSubmit no pudo enviar el correo.'
        })
      };
    } catch (fsErr) {
      console.error('Error en fallback FormSubmit:', fsErr);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({
          ok: false,
          sent: false,
          error: 'Error al enviar notificación vía FormSubmit.'
        })
      };
    }
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      },
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 8000
    });

    const { subject, html, text } = buildSaleEmailContent(order);

    const mailOptions = {
      from: `"Ventas Web Valle Lindo" <${smtpUser}>`,
      to: notifyEmail,
      subject,
      text,
      html
    };

    if (isValidEmail(order.clientEmail)) {
      mailOptions.replyTo = order.clientEmail.trim();
    }

    const info = await transporter.sendMail(mailOptions);
    console.log('Correo de venta enviado:', { orderNum: order.orderNum, messageId: info.messageId, to: notifyEmail });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        sent: true,
        orderNum: order.orderNum,
        recipient: notifyEmail,
        messageId: info.messageId
      })
    };
  } catch (err) {
    console.error('Error enviando correo de venta:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        sent: false,
        error: 'No se pudo enviar el correo de notificación.',
        details: err && err.message ? err.message : String(err)
      })
    };
  }
};
