/**
 * Servidor de Desarrollo Local para Pruebas de Webpay Plus Transbank
 * Comercializadora Valle Lindo
 * 
 * Uso: node server-webpay.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.resolve(__dirname);

// Importar los handlers serverless de Netlify
const webpayCreateHandler = require('./netlify/functions/webpay-create').handler;
const webpayReturnHandler = require('./netlify/functions/webpay-return').handler;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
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

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = decodeURIComponent(parsedUrl.pathname || '/');

  // Helper para leer body (con límite de 1 MB)
  const getBody = () => new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 1024 * 1024) {
        reject(new Error('Payload demasiado grande'));
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });

  // RUTAS API WEBPAY
  if (pathname === '/api/webpay-create' || pathname === '/.netlify/functions/webpay-create') {
    try {
      const body = await getBody();
      const event = {
        httpMethod: req.method,
        headers: { ...req.headers, 'x-forwarded-proto': 'http' },
        body,
        queryStringParameters: parsedUrl.query
      };
      const result = await webpayCreateHandler(event, {});
      res.writeHead(result.statusCode, result.headers);
      res.end(result.body);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  if (pathname === '/api/webpay-return' || pathname === '/.netlify/functions/webpay-return') {
    try {
      const body = await getBody();
      const event = {
        httpMethod: req.method,
        headers: { ...req.headers, 'x-forwarded-proto': 'http' },
        body,
        queryStringParameters: parsedUrl.query
      };
      const result = await webpayReturnHandler(event, {});
      res.writeHead(result.statusCode, result.headers);
      res.end(result.body);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // SERVIR ARCHIVOS ESTÁTICOS (con protección contra Path Traversal)
  const safeRelPath = (pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, ''));
  let filePath = path.resolve(ROOT_DIR, safeRelPath);

  if (!filePath.startsWith(ROOT_DIR + path.sep) && filePath !== ROOT_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Acceso Denegado');
    return;
  }

  // Redirecciones amigables (ej: /checkout -> checkout.html)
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
  console.log(`Valle Lindo Webpay Test Server`);
  console.log(`Servidor activo en: http://localhost:${PORT}`);
  console.log(`Checkout: http://localhost:${PORT}/checkout.html`);
  console.log(`Catálogo: http://localhost:${PORT}/catalogo.html`);
  console.log(`Webpay Create Endpoint: http://localhost:${PORT}/api/webpay-create`);
  console.log(`Webpay Return Endpoint: http://localhost:${PORT}/api/webpay-return`);
  console.log(`====================================================`);
});
