/**
 * @file    run.ts
 * @module  Migrations
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/run.ts
 * @fix     DEF-PLT-002
 *
 * In plain words: runs the migrations (latest) or takes back the last run (rollback), connected as the owner of the tables.
 */
import { createDatabase } from '@libs/database';
import { DatabaseSettings } from '../config/database.js';
import { migrationSource } from './index.js';

export async function runMigrations(command: string): Promise<string[]> {
  if (command !== 'latest' && command !== 'rollback') throw new Error('Migrations: the command is latest or rollback');
  const { connection, pool } = DatabaseSettings.read(undefined, 'owner');
  const db = createDatabase(connection, pool);
  try {
    const [, names] = await db.migrate[command]({ migrationSource });
    return names as string[];
  } finally {
    await db.destroy();
  }
}
