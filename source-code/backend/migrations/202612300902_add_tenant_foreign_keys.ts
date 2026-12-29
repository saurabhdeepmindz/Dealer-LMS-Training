/**
 * @file    202612300902_add_tenant_foreign_keys.ts
 * @module  Migrations
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-20
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-PLT-01 section 5a
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_tenant_foreign_keys.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the database refuses a row that points at nothing or at another tenant's row. When rows already stored
 * break a key, the migration stops, names them and changes nothing (owner's decision, 30 Dec 2026).
 */
import type { StatementRunner } from '@libs/database';
import { withOwnerSight } from './owner-sight.js';

const KEYS: ReadonlyArray<readonly [child: string, column: string, parent: string]> = [
  ['certificate', 'customer_id', 'customer'], ['certificate', 'attempt_id', 'quiz_attempt'], ['quiz_attempt', 'customer_id', 'customer'],
  ['progress', 'customer_id', 'customer'], ['stage_state', 'customer_id', 'customer'], ['tip_state', 'customer_id', 'customer'],
  ['consent_record', 'customer_id', 'customer'], ['consent_record', 'registration_id', 'registration'], ['consent_event', 'customer_id', 'customer'],
  ['consent_event', 'registration_id', 'registration'], ['registration', 'customer_id', 'customer'], ['one_time_code', 'registration_id', 'registration'],
  ['quiz_answer', 'attempt_id', 'quiz_attempt'], ['quiz_attempt_lesson', 'attempt_id', 'quiz_attempt'],
];
/** certificate has its (tenant_id, id) key already. */
const PARENTS = ['customer', 'registration', 'quiz_attempt'];
const TABLES = [...new Set(KEYS.flatMap(([child, , parent]) => [child, parent]))];

const name = (child: string, column: string): string => `${child}_${column}_fkey`;
const count = ([child, column, parent]: (typeof KEYS)[number]): string =>
  `SELECT count(*) INTO n FROM ${child} c WHERE c.${column} IS NOT NULL AND NOT EXISTS (SELECT 1 FROM ${parent} p WHERE p.tenant_id = c.tenant_id AND p.id = c.${column});
  IF n > 0 THEN bad := bad || format(' ${child}.${column}: %s row(s);', n); END IF;`;

/** Counts the rows that would break each key and stops with all of them named. Made of the constants above only. */
const ORPHAN_CHECK = `DO $$
DECLARE n bigint; bad text := '';
BEGIN
  ${KEYS.map(count).join('\n  ')}
  IF bad <> '' THEN RAISE EXCEPTION 'Foreign keys not added; rows with no parent in their tenant:% Correct these rows and run the migration again.', bad; END IF;
END $$`;

export class AddTenantForeignKeysMigration {
  async up(db: StatementRunner): Promise<void> {
    await withOwnerSight(db, TABLES, async () => {
      await db.raw(ORPHAN_CHECK);
      for (const table of PARENTS) await db.raw('ALTER TABLE ?? ADD CONSTRAINT ?? UNIQUE (tenant_id, id)', [table, `${table}_tenant_id_key`]);
      for (const [child, column, parent] of KEYS) {
        // The registration of a known customer and the customer of a new one are written in one transaction.
        const ADD = 'ALTER TABLE ?? ADD CONSTRAINT ?? FOREIGN KEY (tenant_id, ??) REFERENCES ?? (tenant_id, id)';
        const LATE = 'ALTER TABLE ?? ADD CONSTRAINT ?? FOREIGN KEY (tenant_id, ??) REFERENCES ?? (tenant_id, id) DEFERRABLE INITIALLY DEFERRED';
        await db.raw(child === 'registration' ? LATE : ADD, [child, name(child, column), column, parent]);
      }
    });
  }

  async down(db: StatementRunner): Promise<void> {
    for (const [child, column] of [...KEYS].reverse()) await db.raw('ALTER TABLE ?? DROP CONSTRAINT IF EXISTS ??', [child, name(child, column)]);
    for (const table of [...PARENTS].reverse()) await db.raw('ALTER TABLE ?? DROP CONSTRAINT IF EXISTS ??', [table, `${table}_tenant_id_key`]);
  }
}
