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
 * In plain words: the jobs role may read and remove codes, unfinished registrations and their consent rows. It can never
 * remove a customer's consent history. The application role gets no new right.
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
/**
 * The jobs role may remove a consent row only when it names no customer and its registration did not finish (history
 * written before the customer existed names the registration alone). A trigger, not a policy: it holds even when the role
 * sets a tenant, where the tenant policy would otherwise allow the delete.
 */
const CONSENT = ['consent_record', 'consent_event'];
const REFUSE = `CREATE FUNCTION keep_consent_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF current_user = 'dealer_jobs' AND (OLD.customer_id IS NOT NULL OR EXISTS (
    SELECT 1 FROM registration r WHERE r.tenant_id = OLD.tenant_id AND r.id = OLD.registration_id AND r.status = 'used' AND r.customer_id IS NOT NULL))
  THEN RAISE EXCEPTION 'the consent history of a customer is never removed' USING ERRCODE = 'insufficient_privilege';
  END IF;
  RETURN OLD;
END $$`;

export class AddCodeCleanupAccessMigration {
  async up(db: StatementRunner): Promise<void> {
    for (const table of TABLES) {
      const columns = READ[table]!.split(', ');
      const MARKS = columns.map(() => '??').join(', ');
      await db.raw(`GRANT SELECT (${MARKS}), DELETE ON ?? TO dealer_jobs`, [...columns, table]);
      await db.raw('CREATE POLICY ?? ON ?? TO dealer_jobs USING (true)', [`${table}_jobs`, table]);
    }
    await db.raw(REFUSE);
    for (const table of CONSENT) await db.raw('CREATE TRIGGER ?? BEFORE DELETE ON ?? FOR EACH ROW EXECUTE FUNCTION keep_consent_history()', [`${table}_keep_history`, table]);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of CONSENT) await db.raw('DROP TRIGGER IF EXISTS ?? ON ??', [`${table}_keep_history`, table]);
    await db.raw('DROP FUNCTION IF EXISTS keep_consent_history()');
    for (const table of [...TABLES].reverse()) {
      await db.raw('DROP POLICY IF EXISTS ?? ON ??', [`${table}_jobs`, table]);
      await db.raw('REVOKE ALL ON ?? FROM dealer_jobs', [table]);
    }
  }
}
