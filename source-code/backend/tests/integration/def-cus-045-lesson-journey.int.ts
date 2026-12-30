/**
 * @file    def-cus-045-lesson-journey.int.ts
 * @module  Integration tests
 * @fix     DEF-CUS-045, DEF-CUS-046
 * @since   2026-12-30
 *
 * In plain words: against the started customer application and PostgreSQL, a signed-in customer opens a lesson, saves every
 * tip of a stage and reads the stage as complete. The lessons are the made-up ones of a local run.
 */
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import pg from 'pg';
import { startApp, type RunningApp } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

const TENANT = randomUUID();
const TOKEN = 'local-dealer-token-synthetic';
const ORIGIN = 'http://app.dealer.example';
const folder = mkdtempSync(join(tmpdir(), 'lesson-journey-'));
const SMS_FILE = join(folder, 'sms.log');

let world: World;
let api: RunningApp;
let worker: RunningApp;
let cookie = '';

async function notice(): Promise<void> {
  const client = new pg.Client(world.connection('app'));
  await client.connect();
  try {
    await client.query("select set_config('app.tenant_id', $1, false)", [TENANT]);
    const choices = JSON.stringify([{ key: 'learning-record', required: true, label: 'Learning record', text: 'Synthetic text.' }]);
    await client.query(
      "insert into consent_notice (id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at) values ($1,$2,'en','1','Synthetic.',$3,'Synthetic note.','Synthetic full text.', '2026-01-01T00:00:00Z')",
      [randomUUID(), TENANT, choices],
    );
  } finally {
    await client.end();
  }
}

async function call<T>(method: string, path: string, body?: unknown): Promise<{ status: number; data: T; cookies: string[] }> {
  const answer = await fetch(`${api.url}/api/customer/v1/${path}`, {
    method,
    headers: { 'content-type': 'application/json', 'idempotency-key': randomUUID(), origin: ORIGIN, ...(cookie ? { cookie } : {}) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const text = await answer.text();
  return { status: answer.status, data: (text ? (JSON.parse(text) as { data?: T }).data : undefined) as T, cookies: answer.headers.getSetCookie() };
}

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
  await notice();
  const local = { LOCAL_TENANT_ID: TENANT, LOCAL_DEALER_ID: randomUUID(), LOCAL_DEALER_TOKEN: TOKEN, LOCAL_SMS_FILE: SMS_FILE };
  api = await startApp('customer-api', world, { ...local, ALLOWED_ORIGINS: ORIGIN });
  worker = await startApp('background-worker', world, local);
  const { data } = await call<{ registrationId: string }>('POST', 'auth/register', { name: 'Synthetic Learner', mobile: '9000000003', dealerToken: TOKEN, language: 'en', consent: { learningRecord: true } });
  await call('POST', 'auth/code/request', { registrationId: data.registrationId });
  const signedIn = await call('POST', 'auth/code/verify', { registrationId: data.registrationId, code: await sentCode() });
  cookie = signedIn.cookies.map((c) => c.split(';')[0]!).join('; ');
});
afterAll(async () => {
  await Promise.all([api?.stop(), worker?.stop()]);
  await world?.remove();
  rmSync(folder, { recursive: true, force: true });
});

type Progress = { percent: number; lessonsDone: number };
type Programme = { stages: Array<{ stageId: string; parts: Array<{ partId: string }> }> };

describe('DEF-CUS-045, DEF-CUS-046 a signed-in customer learns a stage on a started application', () => {
  it('opens a lesson, saves every tip and reads the stage as complete', async () => {
    const stage = (await call<Programme>('GET', 'programme')).data.stages[0]!;
    for (const { partId } of stage.parts) {
      const lesson = await call<{ tipCount: number }>('GET', `programme/lessons/${partId}`);
      expect(lesson.status).toBe(200);
      for (let tipIndex = 0; tipIndex < lesson.data.tipCount; tipIndex += 1) {
        expect((await call('PUT', `programme/lessons/${partId}/progress`, { state: 'seen', tipIndex })).status).toBe(200);
      }
    }
    const progress = (await call<Progress>('GET', 'programme/progress')).data;
    expect(progress.lessonsDone).toBe(stage.parts.length);
    expect(progress.percent).toBeGreaterThan(0);
    const completion = await call<{ tipsSeen: number; tipsTotal: number }>('GET', `programme/stages/${stage.stageId}/completion`);
    expect(completion.status).toBe(200);
    expect(completion.data.tipsSeen).toBe(completion.data.tipsTotal);
  });
});
