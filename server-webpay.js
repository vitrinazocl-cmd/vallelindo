/**
 * Servidor de Desarrollo y QA Local para Comercializadora Valle Lindo
 * Soporta los handlers ESM Netlify Functions v2 (webpay-create.mjs, webpay-return.mjs, orders.mjs)
 *
 * Uso: node server-webpay.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4'
};

let handlersPromise = null;
function loadHandlers() {
  if (!handlersPromise) {
    handlersPromise = Promise.all([
      import(pathToFileURL(path.join(ROOT_DIR, 'netlify/functions/webpay-create.mjs')).href),
      import(pathToFileURL(path.join(ROOT_DIR, 'netlify/functions/webpay-return.mjs')).href),
      import(pathToFileURL(path.join(ROOT_DIR, 'netlify/functions/orders.mjs')).href)
    ]).then(([createMod, returnMod, ordersMod]) => ({
      webpayCreate: createMod.default,
      webpayReturn: returnMod.default,
      orders: ordersMod.default
    }));
  }
  return handlersPromise;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 1024 * 1024) {
        reject(new Error('Payload demasiado grande'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function invokeNetlifyV2(handler, req, res) {
  try {
    const rawBody = (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS')
      ? undefined
      : await readBody(req);
    const fullUrl = `http://${req.headers.host || `localhost:${PORT}`}${req.url}`;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (Array.isArray(v)) {
        v.forEach((item) => headers.append(k, item));
      } else if (v !== undefined) {
        headers.set(k, v);
      }
    }
    headers.set('x-forwarded-proto', 'http');

    const webReq = new Request(fullUrl, {
      method: req.method,
      headers,
      body: rawBody
    });

    const webRes = await handler(webReq);
    const outHeaders = {};
    webRes.headers.forEach((val, key) => {
      outHeaders[key] = val;
    });
    const outBody = Buffer.from(await webRes.arrayBuffer());
    res.writeHead(webRes.status, outHeaders);
    res.end(outBody);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: err.message || 'Error interno en función local' }));
  }
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || `localhost:${PORT}`}`);
  const pathname = decodeURIComponent(parsedUrl.pathname || '/');

  if (
    pathname === '/api/webpay-create' || pathname === '/.netlify/functions/webpay-create' ||
    pathname === '/api/webpay-return' || pathname === '/.netlify/functions/webpay-return' ||
    pathname === '/api/orders' || pathname === '/.netlify/functions/orders'
  ) {
    const handlers = await loadHandlers();
    if (pathname.endsWith('/webpay-create')) return invokeNetlifyV2(handlers.webpayCreate, req, res);
    if (pathname.endsWith('/webpay-return')) return invokeNetlifyV2(handlers.webpayReturn, req, res);
    if (pathname.endsWith('/orders')) return invokeNetlifyV2(handlers.orders, req, res);
  }

  // Servir archivos estáticos con protección Path Traversal
  const safeRelPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  let filePath = path.resolve(ROOT_DIR, safeRelPath);

  if (!filePath.startsWith(ROOT_DIR + path.sep) && filePath !== ROOT_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Acceso Denegado');
    return;
  }

  if (!path.extname(filePath)) {
    if (fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
      filePath = path.join(filePath, 'index.html');
    }
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Archivo No Encontrado');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`Valle Lindo Local & QA Server`);
  console.log(`Servidor activo en: http://localhost:${PORT}`);
  console.log(`Checkout: http://localhost:${PORT}/checkout.html`);
  console.log(`Catálogo: http://localhost:${PORT}/catalogo.html`);
  console.log(`Orders API: http://localhost:${PORT}/api/orders`);
  console.log(`Webpay Create: http://localhost:${PORT}/api/webpay-create`);
  console.log(`Webpay Return: http://localhost:${PORT}/api/webpay-return`);
  console.log(`====================================================`);
});
