const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const path = require('node:path');

const site = path.join(__dirname, 'site');
const host = process.env.ARBOLNAV_HOST || '127.0.0.1';
const port = 8000;
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.wav': 'audio/wav',
};

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, `http://${host}`).pathname);
  } catch {
    response.writeHead(400).end('Solicitud inválida');
    return;
  }

  const file = path.resolve(site, `.${pathname === '/' ? '/index.html' : pathname}`);
  const relative = path.relative(site, file);
  const contentType = contentTypes[path.extname(file)];
  if (!contentType || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    response.writeHead(404).end('Archivo no encontrado');
    return;
  }

  try {
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': contentType, 'Content-Length': contents.length });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR' || error.code === 'EISDIR') {
      response.writeHead(404).end('Archivo no encontrado');
      return;
    }
    response.writeHead(500).end('No se pudo leer el archivo');
  }
});

server.listen(port, host, () => {
  console.log(`Tarjeta navideña disponible en http://${host}:${port}/`);
});
