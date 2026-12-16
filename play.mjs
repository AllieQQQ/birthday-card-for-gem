// Serve only the finished card. The OS chooses a free loopback port.
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const card = readFileSync(new URL('./docs/index.html', import.meta.url));
const server = createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  if (!['/', '/index.html'].includes(request.url.split('?')[0])) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': card.length,
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(request.method === 'HEAD' ? undefined : card);
});
server.listen(0, '127.0.0.1', () => {
  console.log('http://127.0.0.1:' + server.address().port + '/');
});
