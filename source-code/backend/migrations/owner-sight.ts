/**
 * @file    owner-sight.ts
 * @module  Migrations
 * @story   DEF-PLT-013
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: row-level security is forced, so it binds the owner of the tables too: without a tenant the owner sees
 * no row, and a backfill or a count would silently find nothing. This lifts the force on the named tables while the work
 * runs and puts it back. A migration runs in one transaction, so no other connection ever sees the tables unforced and a
 * failure undoes it all.
 */
import type { StatementRunner } from '@libs/database';

export async function withOwnerSight(db: StatementRunner, tables: readonly string[], work: () => Promise<void>): Promise<void> {
  for (const table of tables) await db.raw('ALTER TABLE ?? NO FORCE ROW LEVEL SECURITY', [table]);
  await work();
  for (const table of tables) await db.raw('ALTER TABLE ?? FORCE ROW LEVEL SECURITY', [table]);
}
