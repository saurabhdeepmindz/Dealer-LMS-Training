/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/api-key-usage-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-009-BE-02
 * @story US-INT01-009
 * @contract none
 * @slice 9  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT01-009-BE-02 | US-INT01-009 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyUsageQueryDto
 * In plain words: Checks the key id and the period of a usage read.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyUsageQueryDto {

  /**
   * @story US-INT01-009  @contract none  @subtask ST-INT01-009-BE-02
   * In plain words: keyId: UUID from the path; an id of another tenant answers 404 in the service, not a validation error.
   * @dependencies none
   */
  schema(): void {
    // TODO: 1 keyId: UUID from the path; an id of another tenant answers 404 in the service, not a
    //       validation error.
    // TODO: 2 from and to: dates; to not before from; both default to the last 30 days (story
    //       default).
    // TODO: 3 No tenant id and no other field; unknown fields are refused.
  }
}
