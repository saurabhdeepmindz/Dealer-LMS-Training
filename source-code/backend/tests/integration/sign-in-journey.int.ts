/**
 * @file    sign-in-journey.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-001
 * @subtask DEF-PLT-005
 * @since   2026-12-29
 *
 * In plain words: against started applications and PostgreSQL, a customer registers, gets a code, signs in and reads the
 * session with the cookies the server set. No public route is refused, and nothing of another tenant is read. The dealer
 * token is a stand-in read from the settings of a local run; the text message is read from a file of the local run.
 */
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import pg from 'pg';
import { startApp, type RunningApp } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

const TENANT = randomUUID();
const OTHER = randomUUID();
const TOKEN = 'local-dealer-token-synthetic';
const MOBILE = '9000000001';
// the screen's own origin; its sibling subdomains are the same site for SameSite and must still be refused
const APP_ORIGIN = 'http://app.dealer.example';
const SIBLING = 'http://other.dealer.example';
const folder = mkdtempSync(join(tmpdir(), 'journey-'));
const SMS_FILE = join(folder, 'sms.log');

let world: World;
let api: RunningApp;
let worker: RunningApp;

async function notice(tenantId: string, summary: string): Promise<void> {
  const client = new pg.Client(world.connection('app'));
  await client.connect();
  try {
    await client.query("select set_config('app.tenant_id', $1, false)", [tenantId]);
    const choices = JSON.stringify([{ key: 'learning-record', required: true, label: 'Learning record', text: 'Synthetic text.' }]);
    await client.query(
      "insert into consent_notice (id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at) values ($1,$2,'en','1',$3,$4,'Synthetic note.','Synthetic full text.', '2026-01-01T00:00:00Z')",
      [randomUUID(), tenantId, summary, choices],
    );
  } finally {
    await client.end();
  }
}

const post = (path: string, body: unknown) =>
  fetch(`${api.url}/api/customer/v1/auth/${path}`, { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': randomUUID() }, body: JSON.stringify(body) });

async function sentCode(): Promise<string> {
  const end = Date.now() + 20_000;
  while (Date.now() < end) {
    const found = existsSync(SMS_FILE) ? readFileSync(SMS_FILE, 'utf8').match(/\b\d{6}\b/g) : null;
    if (found) return found.at(-1)!;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('no code was sent');
}

beforeAll(async () => {
  world = await createWorld();
  await migrate(world.connection('owner'));
  await notice(TENANT, 'Synthetic notice of this tenant.');
  await notice(OTHER, 'OTHER-TENANT-NOTICE');
  const local = { LOCAL_TENANT_ID: TENANT, LOCAL_DEALER_ID: randomUUID(), LOCAL_DEALER_TOKEN: TOKEN, LOCAL_SMS_FILE: SMS_FILE };
  api = await startApp('customer-api', world, { ...local, ALLOWED_ORIGINS: APP_ORIGIN });
  worker = await startApp('background-worker', world, local);
});
afterAll(async () => {
  await Promise.all([api?.stop(), worker?.stop()]);
  await world?.remove();
  rmSync(folder, { recursive: true, force: true });
});

describe('DEF-PLT-001, DEF-PLT-005 a customer signs in on a started application', () => {
  it('a public route is not refused, and the notice is the one of the tenant of the dealer token', async () => {
    const entry = await fetch(`${api.url}/api/customer/v1/auth/entry?dealerToken=${TOKEN}`);
    expect(entry.status).toBe(200);
    const read = await fetch(`${api.url}/api/customer/v1/auth/consent-notice?language=en&dealerToken=${TOKEN}`);
    expect(read.status).toBe(200);
    const text = await read.text();
    expect(text).toContain('Synthetic notice of this tenant.');
    expect(text).not.toContain('OTHER-TENANT-NOTICE');
  });

  it('register, code, sign in and a signed-in read with the cookies; then the refresh', async () => {
    const registered = await post('register', { name: 'Synthetic Person', mobile: MOBILE, dealerToken: TOKEN, language: 'en', consent: { learningRecord: true } });
    expect(registered.status).toBeLessThan(300);
    const { registrationId } = ((await registered.json()) as { data: { registrationId: string } }).data;
    expect((await post('code/request', { registrationId })).status).toBe(200);
    const signedIn = await post('code/verify', { registrationId, code: await sentCode() });
    expect(signedIn.status).toBeLessThan(300);
    const cookies = signedIn.headers.getSetCookie().map((c) => c.split(';')[0]!);
    expect(cookies.map((c) => c.split('=')[0]).sort()).toEqual(['access_token', 'refresh_token']);

    const session = await fetch(`${api.url}/api/customer/v1/auth/session`, { headers: { cookie: cookies.join('; ') } });
    expect(session.status).toBe(200);
    expect((await fetch(`${api.url}/api/customer/v1/auth/session`)).status).toBe(401);

    const refresh = (origin: string | undefined) =>
      fetch(`${api.url}/api/customer/v1/auth/token/refresh`, {
        method: 'POST',
        headers: { cookie: cookies.find((c) => c.startsWith('refresh_token='))!, 'idempotency-key': randomUUID(), ...(origin ? { origin } : {}) },
      });
    for (const origin of [undefined, 'null', SIBLING, 'http://dealer.example', 'http://app.dealer.example.attacker.example', 'https://app.dealer.example', `${APP_ORIGIN}:8443`]) {
      const refused = await refresh(origin);
      expect({ origin, status: refused.status }).toEqual({ origin, status: 403 });
      expect(refused.headers.getSetCookie()).toEqual([]);
    }
    // the refused calls used up nothing: the same value still renews from the allowed origin
    expect((await refresh(APP_ORIGIN)).status).toBe(204);
  });

  it('a change signed in by the access cookie is refused from another origin and the session stays', async () => {
    const registered = await post('register', { name: 'Synthetic Other', mobile: '9000000002', dealerToken: TOKEN, language: 'en', consent: { learningRecord: true } });
    const { registrationId } = ((await registered.json()) as { data: { registrationId: string } }).data;
    rmSync(SMS_FILE, { force: true });
    await post('code/request', { registrationId });
    const signedIn = await post('code/verify', { registrationId, code: await sentCode() });
    const cookie = signedIn.headers.getSetCookie().map((c) => c.split(';')[0]!).join('; ');
    const end = (origin: string) =>
      fetch(`${api.url}/api/customer/v1/auth/session/end`, { method: 'POST', headers: { cookie, origin, 'idempotency-key': randomUUID() } });
    const session = () => fetch(`${api.url}/api/customer/v1/auth/session`, { headers: { cookie } });

    expect((await end(SIBLING)).status).toBe(403);
    expect((await session()).status).toBe(200);
    expect((await end(APP_ORIGIN)).status).toBe(204);
    expect((await session()).status).toBe(401);
  });
});
