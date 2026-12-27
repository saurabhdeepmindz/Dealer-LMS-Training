/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/test-connector.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-005-BE-02
 * @story US-INT02-005
 * @contract none
 * @slice 5  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT02-005-BE-02 | US-INT02-005 | none | criteria none of its own (platform controls apply)
 * @class TestConnectorDto
 * In plain words: Checks the fields of a connection test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TestConnectorDto {

  /**
   * @story US-INT02-005  @contract none  @subtask ST-INT02-005-BE-02
   * In plain words: kind: one of the four stored words; no other field is needed because the saved settings are used.
   * @dependencies none
   */
  schema(): void {
    // TODO: 1 kind: one of the four stored words; no other field is needed because the saved settings
    //       are used.
    // TODO: 2 Idempotency-Key header: 16 to 64 characters, required.
    // TODO: 3 Unknown fields are refused.
  }
}
