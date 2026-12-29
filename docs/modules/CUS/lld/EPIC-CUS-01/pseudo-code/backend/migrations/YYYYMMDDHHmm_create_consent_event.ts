/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_event.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-16
 * @story US-CUS01-002
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class CreateConsentEventMigration
 * In plain words: Creates the insert-only history of consent choices.
 */
export class CreateConsentEventMigration {
  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-16
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: Create consent_event: id, tenant_id, customer_id or registration_id (exactly one), choice, given,
    // TODO:   notice_version, language_shown, channel (kiosk or phone), changed_at, created_at.
    // TODO: Tenant policy, the platform tenant check, and only SELECT and INSERT for the application role.
    // TODO: Copy each row of consent_record into consent_event as its first entry.
  }

  /**
   * @story US-CUS01-002  @contract none  @subtask ST-CUS01-002-BE-16
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the policy, then the table.
  }
}
