/**
 * @file    harness.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: every run gets its own empty database on a real PostgreSQL, connects to it as the application role
 * (not a superuser, owner of no table), and removes it afterwards.
 */
const worldModule = './db.world.js';

describe('integration harness', () => {
  let world: any;
  let app: any;

  beforeAll(async () => {
    const { createWorld } = await import(worldModule);
    world = await createWorld();
    app = await world.client('app');
  });

  afterAll(async () => {
    await app?.end();
    await world?.remove();
  });

  it('connects to PostgreSQL 16 as the application role', async () => {
    const { rows } = await app.query("SELECT current_user AS role, current_setting('server_version') AS version");
    expect(rows[0].role).toBe('dealer_app');
    expect(rows[0].version).toMatch(/^16\./);
  });

  it('that role is not a superuser, cannot bypass row-level security and owns no table', async () => {
    const { rows } = await app.query('SELECT rolsuper, rolbypassrls, rolcreaterole, rolcreatedb FROM pg_roles WHERE rolname = current_user');
    expect(rows[0]).toEqual({ rolsuper: false, rolbypassrls: false, rolcreaterole: false, rolcreatedb: false });
    const owned = await app.query('SELECT count(*)::int AS n FROM pg_tables WHERE tableowner = current_user');
    expect(owned.rows[0].n).toBe(0);
  });

  it('the database is new and empty, and is removed at the end', async () => {
    const { rows } = await app.query("SELECT current_database() AS name, (SELECT count(*)::int FROM pg_tables WHERE schemaname = 'public') AS tables");
    expect(rows[0].name).toBe(world.database);
    expect(world.database).toMatch(/^itest_[0-9a-f]{12}$/);
    expect(rows[0].tables).toBe(0);

    const { createWorld } = await import(worldModule);
    const other = await createWorld();
    const name = other.database;
    await other.remove();
    const left = await app.query('SELECT count(*)::int AS n FROM pg_database WHERE datname = $1', [name]);
    expect(left.rows[0].n).toBe(0);
  });
});
