/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/start-customer-import.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-02
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT02-008-BE-02 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class StartCustomerImportDto
 * In plain words: Checks the fields of an import start.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StartCustomerImportDto {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-02
   * In plain words: file: one uploaded file; name at most 100 characters from letters, digits, dot, hyphen and underscore; the type is decided by content, not by name.
   * @dependencies none
   */
  schema(): void {
    // TODO: 1 file: one uploaded file; name at most 100 characters from letters, digits, dot, hyphen
    //       and underscore; the type is decided by content, not by name.
    // TODO: 2 layoutId: UUID of the tenant's layout, or empty for the default.
    // TODO: 3 Idempotency-Key header: 16 to 64 characters, required. Unknown fields are refused.
  }
}
