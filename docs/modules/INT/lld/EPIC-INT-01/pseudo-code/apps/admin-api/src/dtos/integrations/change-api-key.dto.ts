/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/change-api-key.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-006-BE-04
 * @story US-INT01-006
 * @contract none
 * @slice 6  @action StrictValidationPipe  @kind dto
 */

/**
 * Class RTM: ST-INT01-006-BE-04 | US-INT01-006 | none | criteria none of its own (platform controls apply)
 * @class ChangeApiKeyDto
 * In plain words: Checks the fields of a key change.
 * @dependencies AllowedActionList (ST-INT01-005-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChangeApiKeyDto {

  /**
   * @story US-INT01-006  @contract none  @subtask ST-INT01-006-BE-04
   * In plain words: allowedActions: list of at least one entry, each on AllowedActionList; ratePerMinute: whole number of 1 or more.
   * @dependencies AllowedActionList (ST-INT01-005-BE-05)
   */
  schema(): void {
    // TODO: 1 allowedActions: list of at least one entry, each on AllowedActionList; ratePerMinute:
    //       whole number of 1 or more.
    // TODO: 2 At least one of the two must be present; a rate above the tenant limit is refused by the
    //       service naming the maximum.
    // TODO: 3 No status field: a key cannot be made active again.
  }
}
