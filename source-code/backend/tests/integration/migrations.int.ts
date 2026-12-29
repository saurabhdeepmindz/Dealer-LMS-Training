/**
 * @file    migrations.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the migrations make every table on an empty database, take them all away again, and make them
 * again; each has a real timestamp name.
 */
import { createWorld, type World } from './db.world.js';
import { migrationSource, productDatabase } from './fix.world.js';
import { TABLES } from './tables.world.js';

describe('DEF-PLT-002 migrations on a real database', () => {
  let world: World;
  let db: any;

  beforeAll(async () => {
    world = await createWorld();
  });
  afterAll(async () => {
    await db?.destroy();
    await world?.remove();
  });

  const tables = async (): Promise<string[]> => {
    const owner = await world.client('owner');
    try {
      const { rows } = await owner.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename NOT LIKE 'knex%' ORDER BY tablename");
      return rows.map((r) => r.tablename as string);
    } finally {
      await owner.end();
    }
  };

  it('every migration has a real timestamp name, each only once, in order', async () => {
    const source = await migrationSource();
    const names: string[] = await Promise.all((await source.getMigrations([])).map((m: unknown) => source.getMigrationName(m)));
    expect(names.length).toBeGreaterThanOrEqual(19);
    for (const name of names) expect(name).toMatch(/^20\d{10}_(create|add)_[a-z_]+$/);
    expect(new Set(names.map((n) => n.slice(0, 12))).size).toBe(names.length);
    expect(names).toEqual([...names].sort());
  });

  it('up makes every table, down removes them all, up works again', async () => {
    const source = await migrationSource();
    db = await productDatabase(world.connection('owner'));
    await db.migrate.latest({ migrationSource: source });
    expect(await tables()).toEqual([...TABLES].sort());
    await db.migrate.rollback({ migrationSource: source }, true);
    expect(await tables()).toEqual([]);
    await db.migrate.latest({ migrationSource: source });
    expect(await tables()).toEqual([...TABLES].sort());
  });
});
