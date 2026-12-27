/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-14
 * @story US-CUS01-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS01-002-BE-14 | US-CUS01-002 | none | criteria none of its own (platform controls apply)
 * @class CreateConsentTablesMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateConsentTablesMigration {

  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-14
   * In plain words: create table consent_notice with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table consent_notice with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of consent_notice: id, tenant_id, language, version, summary, choices,
    //       never_kept_note, full_text, published_at
    // TODO: Create table consent_record with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of consent_record: id, tenant_id, customer_id or registration_id, choice
    //       (learning-record, messages, improve-lessons), given (true or false), notice_version,
    //       language_shown, changed_at
  }

  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-14
   * In plain words: drop consent_notice, consent_record in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop consent_notice, consent_record in reverse order of creation (policy first, then
    //       table).
  }
}
