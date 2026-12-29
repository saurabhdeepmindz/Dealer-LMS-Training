/**
 * @file    scheduler-jobs.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-001
 * @subtask DEF-PLT-005
 *
 * In plain words: the scheduled jobs, composed as the scheduler composes them, work on PostgreSQL one tenant at a time.
 * An expired session of the listed tenant is ended, the one of another tenant is left alone, and no job step fails.
 */
import { randomUUID } from 'node:crypto';
import pg from 'pg';
import { DatabaseSettings } from '../../config/database.js';
import { createDatabase } from '../../libs/database/src/services/database.factory.js';
import { composeScheduler } from '../../apps/scheduler-job/src/wiring/compose.js';
import { startSettings } from '../../config/start.js';
import { localSettings } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

const TENANT = randomUUID();
const OTHER = randomUUID();
let world: World;

async function inTenant<T>(tenantId: string, sql: string, values: unknown[]): Promise<T[]> {
  const client = new pg.Client(world.connection('app'));
  await client.connect();
  try {
    await client.query("select set_config('app.tenant_id', $1, false)", [tenantId]);
    return (await client.query(sql, values)).rows as T[];
  } finally {
    await client.end();
  }
}

const expiredSession = (tenantId: string) =>
  inTenant(
    tenantId,
    "insert into session (id, tenant_id, owner_id, family_id, refresh_hash, status, issued_at, last_seen_at, absolute_expires_at) values ($1,$2,$3,$4,$5,'active', now() - interval '2 days', now() - interval '2 days', now() - interval '1 day')",
    [randomUUID(), tenantId, randomUUID(), randomUUID(), randomUUID().replaceAll('-', '').padEnd(64, '0')],
  );
const statuses = async (tenantId: string) => (await inTenant<{ status: string }>(tenantId, 'select status from session', [])).map((r) => r.status);

beforeAll(async () => {
  world = await createWorld();
  await migrate(world.connection('owner'));
  await expiredSession(TENANT);
  await expiredSession(OTHER);
});
afterAll(async () => {
  await world?.remove();
});

describe('DEF-PLT-001, DEF-PLT-005 the scheduled jobs on PostgreSQL', () => {
  it('each job runs inside its tenant and reports no failed step', async () => {
    const env = localSettings(world, 3999, { LOCAL_TENANT_ID: TENANT });
    const start = startSettings(env);
    const resources = start.open();
    const jobsDatabase = createDatabase(DatabaseSettings.read(env, 'jobs').connection);
    try {
      const local = { tenantId: TENANT, dealerId: randomUUID(), dealerToken: 'synthetic', smsFile: env.LOCAL_SMS_FILE!, keySeed: env.LOCAL_KEY_SEED! };
      const scheduler = composeScheduler({ appEnv: 'local', env, security: start.security, local }, resources, jobsDatabase);
      const reports = new Map<string, unknown>();
      for (const job of scheduler.jobs) reports.set(job.name, await job.run());

      expect(reports.get('session cleanup')).toMatchObject({ tenants: 1, ended: 1, failed: 0 });
      expect(reports.get('idle sweep')).toMatchObject({ tenants: 1, failed: 0 });
      expect(reports.get('progress retention')).toMatchObject({ tenants: 1, failed: 0 });
      // two chains read, the listed tenant's and the platform's; the one entry is the session the cleanup ended
      expect(reports.get('audit chain check')).toMatchObject({ tenants: 2, checked: 1, failed: 0, broken: [] });
      expect(await statuses(TENANT)).toEqual(['revoked']);
      expect(await statuses(OTHER)).toEqual(['active']);
    } finally {
      await jobsDatabase.destroy();
      await resources.close();
    }
  });
});
