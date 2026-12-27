/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-008-BE-02
 * @story US-TNT02-008
 * @contract API-SET-09
 * @slice 8  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT02-008-BE-02 | US-TNT02-008 | API-SET-09 | criteria AC-SEC-TNT02-38-03
 * @class LimitChangeRequestDto
 * In plain words: Names and checks the fields of API-SET-09. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitChangeRequestDto {
  // TODO: LLD says: (request and result classes; reason up to a set length)
  // TODO: The fields of API-SET-09 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field limit : assistantQuestions | languageModelCalls | speechMinutes : required yes : One
  //       of the tenant's limits
  // TODO: field requestedValue : whole number from 0 : required yes : Not in the contract file; the HF
  //       dialog asks 'New limit you need'
  // TODO: field reason : string 1 to 500 : required yes : Plain text
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
