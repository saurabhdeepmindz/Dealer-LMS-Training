/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_certificate_code_index.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-001-BE-18
 * @story US-CUS07-001
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddCertificateCodeIndexMigration
 * In plain words: Stops two certificates of a tenant from having the same signed code.
 */
export class AddCertificateCodeIndexMigration {
  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-18
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: CREATE UNIQUE INDEX certificate_signed_code_unique ON certificate (tenant_id, signed_code).
  }

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-18
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the index.
  }
}
