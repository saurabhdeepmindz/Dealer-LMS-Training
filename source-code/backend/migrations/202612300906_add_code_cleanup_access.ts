/**
 * @file    202612300906_add_code_cleanup_access.ts
 * @module  Migrations
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-CUS-01 section 5a
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_code_cleanup_access.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the jobs role may read and remove codes, unfinished registrations and their consent rows. The
 * application role gets no new right.
 */
import type { StatementRunner } from '@libs/database';

/** The columns the removal filters by. The role reads no other: not a name, a mobile number or a code. */
const READ: Readonly<Record<string, string>> = {
  one_time_code: 'tenant_id, registration_id, issued_at',
  registration: 'id, tenant_id, created_at, status, customer_id',
  consent_record: 'tenant_id, registration_id',
  consent_event: 'tenant_id, registration_id',
};
const TABLES = Object.keys(READ);

export class AddCodeCleanupAccessMigration {
  async up(db: StatementRunner): Promise<void> {
    for (const table of TABLES) {
      const columns = READ[table]!.split(', ');
      const MARKS = columns.map(() => '??').join(', ');
      await db.raw(`GRANT SELECT (${MARKS}), DELETE ON ?? TO dealer_jobs`, [...columns, table]);
      await db.raw('CREATE POLICY ?? ON ?? TO dealer_jobs USING (true)', [`${table}_jobs`, table]);
    }
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...TABLES].reverse()) {
      await db.raw('DROP POLICY IF EXISTS ?? ON ??', [`${table}_jobs`, table]);
      await db.raw('REVOKE ALL ON ?? FROM dealer_jobs', [table]);
    }
  }
}
