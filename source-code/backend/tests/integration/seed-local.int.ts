/**
 * @file    seed-local.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-001
 * @subtask DEF-PLT-001
 *
 * In plain words: the local seed adds the synthetic consent notices once, and refuses every environment but local.
 */
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

const SCRIPT = fileURLToPath(new URL('../../scripts/seed-local.mjs', import.meta.url));
const TENANT = randomUUID();
let world: World;

const seed = (appEnv: string) => {
  const app = world.connection('app');
  const env = { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, APP_ENV: appEnv, DB_HOST: app.host, DB_PORT: String(app.port), DB_NAME: app.database, DB_APP_PASSWORD: app.password, LOCAL_TENANT_ID: TENANT };
  return spawnSync(process.execPath, [SCRIPT], { env, encoding: 'utf8' });
};

async function notices(): Promise<number> {
  const client = new pg.Client(world.connection('app'));
  await client.connect();
  try {
    await client.query("select set_config('app.tenant_id', $1, false)", [TENANT]);
    return (await client.query('select count(*)::int as n from consent_notice')).rows[0].n;
  } finally {
    await client.end();
  }
}

beforeAll(async () => {
  world = await createWorld();
  await migrate(world.connection('owner'));
});
afterAll(async () => {
  await world?.remove();
});

describe('DEF-PLT-001 the local seed', () => {
  it('refuses an environment that is not local and writes nothing', async () => {
    const result = seed('test');
    expect(result.status).not.toBe(0);
    expect(await notices()).toBe(0);
  });

  it('adds the English and Hindi notice once', async () => {
    expect(seed('local').status).toBe(0);
    expect(seed('local').stdout).toContain('nothing to do');
    expect(await notices()).toBe(2);
  });
});
