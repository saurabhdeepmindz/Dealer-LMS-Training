/**
 * @file    fix.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the one place that names what the fix of DEF-PLT-002 must provide, so the tests below fail for the
 * reason in the register until it exists: an ordered list of migrations for Knex, and the connection of the product.
 * The names are strings, so type checking passes while they do not exist.
 */
import type { Connection } from './db.world.js';

const load = (name: string): Promise<any> => import(/* @vite-ignore */ name);

/** A Knex instance made by the product's own library for this connection. */
export async function productDatabase(connection: Connection): Promise<any> {
  const lib = await load('../../libs/database/src/index.js');
  if (typeof lib.createDatabase !== 'function') throw new Error('DEF-PLT-002: the database library opens no connection (createDatabase is missing)');
  return lib.createDatabase(connection);
}

export async function migrationSource(): Promise<any> {
  return (await load('../../migrations/index.js')).migrationSource;
}

/** Runs every migration as the owner role, then closes that connection. */
export async function migrate(owner: Connection): Promise<void> {
  const source = await migrationSource();
  const db = await productDatabase(owner);
  try {
    await db.migrate.latest({ migrationSource: source });
  } finally {
    await db.destroy();
  }
}
