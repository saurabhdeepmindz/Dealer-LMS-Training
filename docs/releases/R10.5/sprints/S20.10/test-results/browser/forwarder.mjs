// S20.10 walk only, not part of the application. A production build forwards no /api (in a real environment the load balancer
// does it by path), so this stands in: HTTPS on 127.0.0.1:3000, /api to the local customer API, the rest to `next start`.
// Headers pass unchanged both ways. Usage: node forwarder.mjs <certificate folder>
import { readFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';

const folder = process.argv[2];
const tls = { key: readFileSync(path.join(folder, 'localhost-key.pem')), cert: readFileSync(path.join(folder, 'localhost-cert.pem')) };

https.createServer(tls, (request, response) => {
  const port = request.url.startsWith('/api/') ? 3101 : 3400;
  const onward = http.request({ host: '127.0.0.1', port, method: request.method, path: request.url, headers: request.headers }, (answer) => {
    response.writeHead(answer.statusCode, answer.headers);
    answer.pipe(response);
  });
  onward.on('error', () => { response.writeHead(502); response.end(); });
  request.pipe(onward);
}).listen(3000, '127.0.0.1', () => console.log('forwarder on https://localhost:3000'));
