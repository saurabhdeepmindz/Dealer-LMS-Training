/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-02
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLE = 'certificate_file';

/**
 * Class RTM: ST-CUS07-001-BE-02 | US-CUS07-001 | none | criteria AC-SEC-CUS-17-04
 * @class CreateCertificateFileMigration
 * In plain words: Creates the certificate file table (up) and removes it again (down): one row for each certificate and kind (the PDF and the share image), so a second render
 * makes no second file; a ready file must carry its stored reference and its checksum; the tenant row-level policy is added after the table.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); the certificate table (ST-CUS07-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateCertificateFileMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE ${TABLE} (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  certificate_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('pdf', 'share_image')),
  file_ref text,
  checksum text,
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'ready', 'failed')),
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  FOREIGN KEY (tenant_id, certificate_id) REFERENCES certificate (tenant_id, id),
  CHECK (state <> 'ready' OR (file_ref IS NOT NULL AND checksum IS NOT NULL))
)`);
    await db.raw('CREATE UNIQUE INDEX certificate_file_one_per_kind ON certificate_file (tenant_id, certificate_id, kind)');
    await TenantPolicyBuilder.apply(db, TABLE);
  }

  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, TABLE);
    await db.raw(`DROP TABLE IF EXISTS ${TABLE}`);
  }
}
