/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-01
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLE = 'certificate';

/**
 * Class RTM: ST-CUS07-001-BE-01 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01
 * @class CreateCertificateMigration
 * In plain words: Creates the certificate table (up) and removes it again (down): one certificate for each customer of a tenant (unique index, the second lock of the issue),
 * one serial number for each tenant, a trigger that refuses any change of the serial number or the signed code, and the tenant row-level policy. The file of a certificate
 * and the serial counter have their own migrations.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateCertificateMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE ${TABLE} (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  attempt_id uuid NOT NULL,
  serial text NOT NULL,
  signed_code text NOT NULL,
  status text NOT NULL CHECK (status IN ('issued', 'revoked')),
  issued_on timestamptz NOT NULL,
  holder_name text NOT NULL,
  dealer_name text,
  certificate_name text NOT NULL,
  issuer text NOT NULL,
  design_ref text NOT NULL,
  language text NOT NULL
)`);
    await db.raw('CREATE UNIQUE INDEX certificate_one_per_customer ON certificate (tenant_id, customer_id)');
    await db.raw('CREATE UNIQUE INDEX certificate_serial_unique ON certificate (tenant_id, serial)');
    await db.raw('CREATE UNIQUE INDEX certificate_tenant_id ON certificate (tenant_id, id)');
    await db.raw(`CREATE OR REPLACE FUNCTION certificate_freeze() RETURNS trigger AS $$
BEGIN
  IF NEW.serial IS DISTINCT FROM OLD.serial OR NEW.signed_code IS DISTINCT FROM OLD.signed_code THEN
    RAISE EXCEPTION 'the serial number and the signed code of a certificate are never changed';
  END IF;
  RETURN NEW;
END
$$ LANGUAGE plpgsql`);
    await db.raw('CREATE TRIGGER certificate_freeze_serial BEFORE UPDATE ON certificate FOR EACH ROW EXECUTE FUNCTION certificate_freeze()');
    await TenantPolicyBuilder.apply(db, TABLE);
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('DROP TRIGGER IF EXISTS certificate_freeze_serial ON certificate');
    await db.raw('DROP FUNCTION IF EXISTS certificate_freeze()');
    await TenantPolicyBuilder.remove(db, TABLE);
    await db.raw(`DROP TABLE IF EXISTS ${TABLE}`);
  }
}
