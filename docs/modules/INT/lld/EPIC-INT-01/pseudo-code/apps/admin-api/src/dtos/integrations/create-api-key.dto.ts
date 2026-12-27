/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/create-api-key.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-09
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action StrictValidationPipe, ValidationFailedException  @kind dto
 */

/**
 * Class RTM: ST-INT01-005-BE-09 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class CreateApiKeyDto
 * @owasp A03 AC-SEC-INT01-X-08
 * Control (A03): Wrong type, length, format or hostile text in a name, address, event or field is refused [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of a key creation.
 * @dependencies AllowedActionList (ST-INT01-005-BE-05); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateApiKeyDto {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-09
   * In plain words: name: required plain text of 1 to 80 characters; refuse markup.
   * @dependencies AllowedActionList (ST-INT01-005-BE-05); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: 1 name: required plain text of 1 to 80 characters; refuse markup.
    // TODO: 2 allowedActions: a list of at least one operation id; each on AllowedActionList (checked
    //       again by the service).
    // TODO: 3 ratePerMinute: whole number of 1 or more, at most the tenant limit (the service
    //       compares); when missing the default of 60 is used (suggested default).
    // TODO: 4 Unknown fields are refused by StrictValidationPipe; no tenant id is accepted.
  }
}
