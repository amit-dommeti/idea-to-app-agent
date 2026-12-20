import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import handler from './api/generate.js';

try {
  process.loadEnvFile(new URL('./.env', import.meta.url));
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}

const types = {
  '.html':'text/html', '.css':'text/css', '.js':'application/javascript',
  '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png',
  '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.ico':'image/x-icon'
};

const server = http.createServer(async (request, response) => {
  const send = (status, body, type='application/json') => {
    response.writeHead(status, {'Content-Type':type, 'X-Content-Type-Options':'nosniff'});
    response.end(type === 'application/json' && !Buffer.isBuffer(body) ? JSON.stringify(body) : body);
  };
  try {
    const path = request.url.split('?')[0];
    if (path === '/api/generate') {
      let body = '';
      request.setEncoding('utf8');
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 16384) return send(413, {error:'Request too large.'});
      }
      request.body = body ? JSON.parse(body) : {};
      // Reuse the same handler as the hosted entry point.
      await handler(request, {
        setHeader: (name, value) => response.setHeader(name, value),
        status: code => ({json:data => send(code, data)})
      });
      return;
    }
    if (request.method !== 'GET') return send(405,{error:'Method not allowed.'});
    const file = path === '/' ? '/index.html' : path;
    const mime = types[extname(file)];
    if (!mime || !/^\/[\w-]+\.[\w]+$/.test(file)) return send(404,{error:'Not found.'});
    send(200, await readFile(new URL('./public' + file, import.meta.url)), mime);
  } catch (e) {
    if (e instanceof SyntaxError) return send(400,{error:'Invalid JSON.'});
    if (e.code === 'ENOENT') return send(404,{error:'Not found.'});
    send(500,{error:'Request failed.'});
  }
});
const port = Number(process.env.PORT) || 3000;
server.listen(port, '127.0.0.1', () => {
  console.log('Idea-to-App Agent running at http://127.0.0.1:' + port);
});
