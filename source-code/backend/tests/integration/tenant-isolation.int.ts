/**
 * @file    tenant-isolation.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: on the real tables made by our migrations, and connected as the application role, one tenant never
 * reads, changes, removes or adds another tenant's row, and a connection with no tenant sees nothing.
 */
import { randomUUID } from 'node:crypto';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';
import { rows, TABLES } from './tables.world.js';

const insert = (table: string, row: Record<string, unknown>) => {
  const keys = Object.keys(row);
  return { text: `INSERT INTO ${table} (${keys.map((k) => `"${k}"`).join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')})`, values: Object.values(row) };
};

/** The tables the cross-tenant jobs reach (DEF-PLT-002; more since DEF-PLT-013). */
const JOBS_TABLES = ['consent_event', 'consent_record', 'idempotency_record', 'one_time_code', 'outbox_entry', 'registration', 'session'];

describe('DEF-PLT-002 tenant isolation on the real tables (AC-SEC tenant isolation, OWASP A01)', () => {
  let world: World;
  let app: any;
  const tenantA = randomUUID();
  const tenantB = randomUUID();
  const fixtures = rows(tenantA);

  /** Runs `work` in a transaction bound to the tenant, as RlsSession does it; rolls back when `keep` is false. */
  const inTenant = async <T>(tenant: string, work: () => Promise<T>, keep = true): Promise<T> => {
    await app.query('BEGIN');
    try {
      await app.query("SELECT set_config('app.tenant_id', $1, true), set_config('app.unit_id', '', true)", [tenant]);
      const result = await work();
      await app.query(keep ? 'COMMIT' : 'ROLLBACK');
      return result;
    } catch (error) {
      await app.query('ROLLBACK');
      throw error;
    }
  };
  const count = async (table: string): Promise<number> => (await app.query(`SELECT count(*)::int AS n FROM ${table}`)).rows[0].n;

  beforeAll(async () => {
    world = await createWorld();
    await migrate(world.connection('owner'));
    app = await world.client('app');
    await inTenant(tenantA, async () => {
      for (const [table, row] of fixtures) await app.query(insert(table, row));
    });
  });
  afterAll(async () => {
    await app?.end();
    await world?.remove();
  });

  it('every table has row-level security enabled and forced, with a policy, and is not owned by the application role', async () => {
    const { rows: found } = await app.query(`SELECT c.relname AS name, c.relrowsecurity AS enabled, c.relforcerowsecurity AS forced,
        pg_get_userbyid(c.relowner) AS owner, 
        (SELECT array_agg(p.polname || ':' || CASE WHEN p.polroles = '{0}' THEN 'all' ELSE (SELECT string_agg(rolname, ',') FROM pg_roles WHERE oid = ANY (p.polroles)) END ORDER BY p.polname)::text[] FROM pg_policy p WHERE p.polrelid = c.oid) AS policies
      FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind = 'r' AND c.relname NOT LIKE 'knex%' ORDER BY c.relname`);
    expect(found.map((t: any) => t.name)).toEqual([...TABLES].sort());
    for (const t of found) {
      const jobs = JOBS_TABLES.includes(t.name) ? [`${t.name}_jobs:dealer_jobs`] : [];
      expect(t).toMatchObject({ enabled: true, forced: true, owner: 'dealer_owner', policies: [...jobs, `${t.name}_tenant_isolation:all`] });
    }
  });

  it('a certificate file cannot point at the certificate of another tenant (the foreign key ignores row-level security)', async () => {
    const mine = fixtures.find(([table]) => table === 'certificate')![1];
    const file = { id: randomUUID(), tenant_id: tenantB, certificate_id: mine.id, kind: 'share_image' };
    await expect(inTenant(tenantB, () => app.query(insert('certificate_file', file)), false)).rejects.toThrow(/foreign key/);
  });

  it.each(TABLES)('%s: only its own tenant reads, changes, removes or adds the row', async (table) => {
    const row = fixtures.find(([name]) => name === table)![1];
    expect(await inTenant(tenantA, () => count(table))).toBe(1);
    expect(await inTenant(tenantB, () => count(table))).toBe(0);
    expect(await count(table)).toBe(0);
    const writes = [`UPDATE ${table} SET tenant_id = tenant_id`, `DELETE FROM ${table}`];
    // The consent history is insert-only: the application role may not even try (DEF-PLT-013).
    for (const sql of writes) {
      if (table === 'consent_event') await expect(inTenant(tenantB, () => app.query(sql), false)).rejects.toThrow(/permission denied/);
      else expect((await inTenant(tenantB, () => app.query(sql), false) as any).rowCount).toBe(0);
    }
    await expect(inTenant(tenantB, () => app.query(insert(table, row)), false)).rejects.toThrow(/row-level security/);
  });
});
