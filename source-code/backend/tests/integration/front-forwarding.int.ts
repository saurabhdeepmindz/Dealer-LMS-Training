/**
 * @file    front-forwarding.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-011
 * @subtask DEF-PLT-011
 *
 * In plain words: the screen's own address reaches the customer API, and the origin check stays in force on the way. The
 * front end runs over HTTPS with a certificate made for this run. The front end's list is one origin longer than the
 * API's, so a write from that origin passes the front end and must still be refused by the API: that shows the API gets
 * the browser's Origin unchanged.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { request } from 'node:https';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startApp, type RunningApp } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

const FRONT = fileURLToPath(new URL('../../../frontend/', import.meta.url));
const SEED = fileURLToPath(new URL('../../scripts/seed-local.mjs', import.meta.url));
const TOKEN = 'local-dealer-token-synthetic';
const TENANT = randomUUID();
const ONLY_THE_FRONT = 'https://only-the-front.dealer.example';
const folder = mkdtempSync(join(tmpdir(), 'front-'));
const KEY = join(folder, 'key.pem');
const CERT = join(folder, 'cert.pem');

let world: World;
let api: RunningApp;
let front: ChildProcess;
let origin: string;
let output = '';

const freePort = (): Promise<number> =>
  new Promise((resolve) => {
    const server = createServer();
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });

interface Answer {
  status: number;
  body: string;
  cookies: string[];
}

function call(method: string, path: string, headers: Record<string, string> = {}, body?: unknown): Promise<Answer> {
  return new Promise((resolve, reject) => {
    const sent = request(`${origin}${path}`, { method, ca: readFileSync(CERT), headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...headers } }, (res) => {
      let text = '';
      res.on('data', (d) => (text += d));
      res.on('end', () => resolve({ status: res.statusCode!, body: text, cookies: res.headers['set-cookie'] ?? [] }));
    });
    sent.on('error', reject);
    sent.end(body ? JSON.stringify(body) : undefined);
  });
}

beforeAll(async () => {
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', KEY, '-out', CERT, '-days', '1', '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost'], { encoding: 'utf8' });
  if (made.status !== 0) throw new Error('openssl could not make the certificate of this run');
  world = await createWorld();
  await migrate(world.connection('owner'));
  const app = world.connection('app');
  const seeded = spawnSync(process.execPath, [SEED], {
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, APP_ENV: 'local', DB_HOST: app.host, DB_PORT: String(app.port), DB_NAME: app.database, DB_APP_PASSWORD: app.password, LOCAL_TENANT_ID: TENANT },
    encoding: 'utf8',
  });
  if (seeded.status !== 0) throw new Error(`the seed failed: ${seeded.stderr}`);
  const port = await freePort();
  origin = `https://localhost:${port}`;
  api = await startApp('customer-api', world, { LOCAL_TENANT_ID: TENANT, LOCAL_SMS_FILE: join(folder, 'sms.log'), ALLOWED_ORIGINS: origin });
  front = spawn(process.execPath, [join(FRONT, 'node_modules/next/dist/bin/next'), 'dev', '-p', String(port), '--experimental-https', '--experimental-https-key', KEY, '--experimental-https-cert', CERT], {
    cwd: FRONT,
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, API_ORIGIN: api.url, ALLOWED_ORIGINS: `${origin},${ONLY_THE_FRONT}` },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  front.stdout!.on('data', (d) => (output += d));
  front.stderr!.on('data', (d) => (output += d));
  const end = Date.now() + 120_000;
  while (Date.now() < end) {
    if (await call('GET', '/').then(() => true, () => false)) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`the front end did not start: ${output.slice(-1500)}`);
}, 180_000);

afterAll(async () => {
  if (front && front.exitCode === null) {
    const gone = new Promise((r) => front.once('exit', r));
    front.kill();
    await gone;
  }
  await api?.stop();
  await world?.remove();
  rmSync(folder, { recursive: true, force: true });
});

const register = (from: string, extra: Record<string, string> = {}) =>
  call('POST', '/api/customer/v1/auth/register', { origin: from, 'idempotency-key': randomUUID(), ...extra }, { name: 'Synthetic Person', mobile: '9000000003', dealerToken: TOKEN, language: 'en', consent: { learningRecord: true } });

describe('DEF-PLT-011 the screen reaches the API through its own address', () => {
  it('a read is answered by the API', async () => {
    const entry = await call('GET', `/api/customer/v1/auth/entry?dealerToken=${TOKEN}`);
    expect(entry.status).toBe(200);
  }, 60_000);

  it('a write from the screen origin reaches the API', async () => {
    expect((await register(origin)).status).toBe(201);
  }, 60_000);

  it('the front end refuses a write from a sibling subdomain', async () => {
    const refused = await register('https://other.dealer.example');
    expect(refused.status).toBe(403);
    expect(refused.body).toContain('ORIGIN_NOT_ALLOWED');
  });

  it('the API still refuses a cookie change from an origin it does not list', async () => {
    const refused = await register(ONLY_THE_FRONT, { cookie: 'access_token=synthetic' });
    expect(refused.status).toBe(403);
    expect(refused.body).toContain('ACCESS_DENIED');
    expect(refused.cookies).toEqual([]);
  });
});
