/**
 * @file    front-forwarding.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-011
 * @subtask DEF-PLT-011
 *
 * In plain words: the screen's own address reaches the customer API, and the origin check stays in force on the way. The
 * front end is started with the developer's own command (scripts/dev-local.mjs), which runs it over HTTPS with a certificate
 * it makes itself, and it must answer on 127.0.0.1 and on no network address of the machine. The front end's list is one origin longer than the
 * API's, so a write from that origin passes the front end and must still be refused by the API: that shows the API gets
 * the browser's Origin unchanged.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { request } from 'node:https';
import { connect, createServer } from 'node:net';
import { networkInterfaces, tmpdir } from 'node:os';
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
const CERT = join(folder, 'localhost-cert.pem');

let world: World;
let api: RunningApp;
let front: ChildProcess;
let origin: string;
let frontPort: number;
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
  headers: Record<string, string | string[] | undefined>;
}

function call(method: string, path: string, headers: Record<string, string> = {}, body?: unknown): Promise<Answer> {
  return new Promise((resolve, reject) => {
    const sent = request(`${origin}${path}`, { method, ca: readFileSync(CERT), headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...headers } }, (res) => {
      let text = '';
      res.on('data', (d) => (text += d));
      res.on('end', () => resolve({ status: res.statusCode!, body: text, cookies: res.headers['set-cookie'] ?? [], headers: res.headers }));
    });
    sent.on('error', reject);
    sent.end(body ? JSON.stringify(body) : undefined);
  });
}

beforeAll(async () => {
  world = await createWorld();
  await migrate(world.connection('owner'));
  const app = world.connection('app');
  const seeded = spawnSync(process.execPath, [SEED], {
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, APP_ENV: 'local', DB_HOST: app.host, DB_PORT: String(app.port), DB_NAME: app.database, DB_APP_PASSWORD: app.password, LOCAL_TENANT_ID: TENANT },
    encoding: 'utf8',
  });
  if (seeded.status !== 0) throw new Error(`the seed failed: ${seeded.stderr}`);
  const port = await freePort();
  frontPort = port;
  origin = `https://localhost:${port}`;
  api = await startApp('customer-api', world, { LOCAL_TENANT_ID: TENANT, LOCAL_SMS_FILE: join(folder, 'sms.log'), ALLOWED_ORIGINS: origin });
  front = spawn(process.execPath, [join(FRONT, 'scripts/dev-local.mjs')], {
    cwd: FRONT,
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, DEV_LOCAL_PORT: String(port), DEV_LOCAL_CERT_DIR: folder, API_ORIGIN: api.url, ALLOWED_ORIGINS: `${origin},${ONLY_THE_FRONT}` },
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: process.platform !== 'win32',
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
    // the command starts the server as a child process, so the whole tree of this run is ended
    if (process.platform === 'win32') spawnSync('taskkill', ['/F', '/T', '/PID', String(front.pid)]);
    else process.kill(-front.pid!, 'SIGTERM');
    await gone;
  }
  await api?.stop();
  await world?.remove();
  rmSync(folder, { recursive: true, force: true });
});

const reaches = (host: string): Promise<boolean> =>
  new Promise((resolve) => {
    const socket = connect({ host, port: frontPort, timeout: 3000 });
    const done = (answer: boolean) => {
      socket.destroy();
      resolve(answer);
    };
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
  });

const register = (from: string, extra: Record<string, string> = {}) =>
  call('POST', '/api/customer/v1/auth/register', { origin: from, 'idempotency-key': randomUUID(), ...extra }, { name: 'Synthetic Person', mobile: '9000000003', dealerToken: TOKEN, language: 'en', consent: { learningRecord: true } });

describe('DEF-PLT-011 the screen reaches the API through its own address', () => {
  it('listens on 127.0.0.1 and on no network address of the machine', async () => {
    const network = Object.values(networkInterfaces()).flat().filter((a) => a && !a.internal && !a.address.startsWith('fe80'));
    expect(network.length).toBeGreaterThan(0);
    expect(await reaches('127.0.0.1')).toBe(true);
    for (const found of network) expect({ address: found!.address, reached: await reaches(found!.address) }).toEqual({ address: found!.address, reached: false });
  }, 60_000);

  it('the answers of the API keep their no-store and security headers', async () => {
    const path = `/api/customer/v1/auth/entry?dealerToken=${TOKEN}`;
    const direct = await fetch(`${api.url}${path}`);
    const through = await call('GET', path);
    for (const name of ['cache-control', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'strict-transport-security', 'content-security-policy']) {
      if (direct.headers.get(name) !== null) expect({ name, present: through.headers[name] !== undefined }).toEqual({ name, present: true });
    }
    if (direct.headers.get('cache-control')?.includes('no-store')) expect(through.headers['cache-control']).toContain('no-store');
    expect(through.headers['x-content-type-options']).toContain('nosniff');
  }, 60_000);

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
