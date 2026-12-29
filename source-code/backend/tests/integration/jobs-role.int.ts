/**
 * @file    jobs-role.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the role of the cross-tenant jobs (question Q1) reaches the rows of every tenant in the tables its jobs
 * need only, and can do there no more than they need: claim and close outbox entries, delete old idempotency records and,
 * since DEF-PLT-013, remove old sessions, codes and unfinished registrations without reading what is in them.
 */
import { randomUUID } from 'node:crypto';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';
import { rows, TABLES } from './tables.world.js';

const OPEN = ['idempotency_record', 'outbox_entry'];
/** Tables where the role may delete and read only the columns the removal filters by. */
const REMOVAL = ['consent_event', 'consent_record', 'one_time_code', 'registration', 'session'];

describe('DEF-PLT-002 the jobs role (OWASP A01, least rights)', () => {
  let world: World;
  let jobs: any;
  const tenants = [randomUUID(), randomUUID()];
  const denied = (sql: string) => expect(jobs.query(sql)).rejects.toThrow(/permission denied/);

  beforeAll(async () => {
    world = await createWorld();
    await migrate(world.connection('owner'));
    const app = await world.client('app');
    for (const tenant of tenants) {
      await app.query('BEGIN');
      await app.query("SELECT set_config('app.tenant_id', $1, true)", [tenant]);
      for (const [table, row] of rows(tenant).filter(([name]) => OPEN.includes(name))) {
        const keys = Object.keys(row);
        await app.query(`INSERT INTO ${table} (${keys.map((k) => `"${k}"`).join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')})`, Object.values(row));
      }
      await app.query('COMMIT');
    }
    await app.end();
    jobs = await world.client('jobs');
  });
  afterAll(async () => {
    await jobs?.end();
    await world?.remove();
  });

  it('is not a superuser, cannot bypass row-level security and owns no table', async () => {
    const { rows: found } = await jobs.query('select rolsuper, rolbypassrls, (select count(*)::int from pg_tables where tableowner = current_user) as owned from pg_roles where rolname = current_user');
    expect(found[0]).toEqual({ rolsuper: false, rolbypassrls: false, owned: 0 });
  });

  it('claims and closes outbox entries of every tenant', async () => {
    const claimed = await jobs.query("UPDATE outbox_entry SET attempts = attempts + 1, next_attempt_at = now() WHERE id IN (SELECT id FROM outbox_entry WHERE status = 'new' FOR UPDATE SKIP LOCKED) RETURNING id, tenant_id, effect, payload, status, attempts, next_attempt_at, created_at");
    expect(claimed.rows.map((r: any) => r.tenant_id).sort()).toEqual([...tenants].sort());
    expect((await jobs.query("UPDATE outbox_entry SET status = 'done'")).rowCount).toBe(2);
  });

  it.each(['id', 'tenant_id', 'effect', 'payload', 'created_at'])('cannot change outbox_entry.%s', async (column) => {
    await denied(`UPDATE outbox_entry SET ${column} = ${column}`);
  });

  it('cannot add or remove an outbox entry, nor add or change an idempotency record', async () => {
    await denied('DELETE FROM outbox_entry');
    await denied('INSERT INTO outbox_entry DEFAULT VALUES');
    await denied('INSERT INTO idempotency_record DEFAULT VALUES');
    await denied('UPDATE idempotency_record SET result_status = 500');
  });

  it('deletes the idempotency records of every tenant', async () => {
    expect((await jobs.query('DELETE FROM idempotency_record WHERE created_at <= now()')).rowCount).toBe(2);
  });

  it.each(TABLES.filter((t) => !OPEN.includes(t) && !REMOVAL.includes(t)))('reads nothing from %s', async (table) => {
    await denied(`SELECT 1 FROM ${table}`);
  });

  it.each([
    ['registration', 'name_encrypted'], ['registration', 'mobile_encrypted'], ['registration', 'mobile_hash'], ['registration', 'handle_hash'],
    ['one_time_code', 'code_hash'], ['session', 'refresh_hash'], ['session', 'owner_id'], ['consent_record', 'given'], ['consent_event', 'customer_id'],
  ])('does not read %s.%s', async (table, column) => {
    await denied(`SELECT ${column} FROM ${table}`);
  });

  it.each(REMOVAL)('cannot add or change a row of %s', async (table) => {
    await denied(`INSERT INTO ${table} DEFAULT VALUES`);
    await denied(`UPDATE ${table} SET tenant_id = tenant_id`);
  });
});
