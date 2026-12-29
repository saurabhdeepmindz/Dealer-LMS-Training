/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_tenant_foreign_keys.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT01-001-BE-20
 * @story US-PLT01-001
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddTenantForeignKeysMigration
 * In plain words: Makes the database refuse a row that points at nothing or at another tenant's row.
 */
export class AddTenantForeignKeysMigration {
  /**
   * @story US-PLT01-001  @contract none  @subtask ST-PLT01-001-BE-20
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: Before adding a key, delete nothing: count rows with no parent and stop with their table names if any.
    // TODO: Unique (tenant_id, id) on customer, registration and quiz_attempt (certificate has it already).
    // TODO: Foreign keys on (tenant_id, x): customer_id to customer on certificate, quiz_attempt, progress, stage_state,
    // TODO:   tip_state, consent_record, consent_event and registration; registration_id to registration on one_time_code,
    // TODO:   consent_record and consent_event; attempt_id to quiz_attempt on quiz_answer, quiz_attempt_lesson, certificate.
    // TODO: registration.customer_id is DEFERRABLE INITIALLY DEFERRED (both rows are written in one transaction).
    // TODO: session.owner_id and credential.owner_id point at customers or staff, so they get no key.
  }

  /**
   * @story US-PLT01-001  @contract none  @subtask ST-PLT01-001-BE-20
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the foreign keys, then the unique constraints added here.
  }
}
