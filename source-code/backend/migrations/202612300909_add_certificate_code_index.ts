/**
 * @file    202612300909_add_certificate_code_index.ts
 * @module  Migrations
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-18
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-CUS-07 section 5a
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_certificate_code_index.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: two certificates of a tenant never have the same signed code.
 */
import type { StatementRunner } from '@libs/database';

export class AddCertificateCodeIndexMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('CREATE UNIQUE INDEX certificate_signed_code_unique ON certificate (tenant_id, signed_code)');
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('DROP INDEX IF EXISTS certificate_signed_code_unique');
  }
}
