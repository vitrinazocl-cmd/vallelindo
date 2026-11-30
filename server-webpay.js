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

// Importar los handlers serverless de Netlify
const webpayCreateHandler = require('./netlify/functions/webpay-create').handler;
const webpayReturnHandler = require('./netlify/functions/webpay-return').handler;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Habilitar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Helper para leer body
  const getBody = () => new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => resolve(data));
  });

  // RUTAS API WEBPAY
  if (pathname === '/api/webpay-create' || pathname === '/.netlify/functions/webpay-create') {
    const body = await getBody();
    const event = {
      httpMethod: req.method,
      headers: req.headers,
      body: body,
      queryStringParameters: parsedUrl.query
    };

    try {
      const result = await webpayCreateHandler(event, {});
      res.writeHead(result.statusCode, result.headers);
      res.end(result.body);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  if (pathname === '/api/webpay-return' || pathname === '/.netlify/functions/webpay-return') {
    const body = await getBody();
    const event = {
      httpMethod: req.method,
      headers: req.headers,
      body: body,
      queryStringParameters: parsedUrl.query
    };

    try {
      const result = await webpayReturnHandler(event, {});
      res.writeHead(result.statusCode, result.headers);
      res.end(result.body);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // SERVIR ARCHIVOS ESTÁTICOS
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);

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
