/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-005-BE-05
 * @story US-CNT03-005
 * @contract API-CNT-23, API-CNT-24
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT03-005-BE-05 | US-CNT03-005 | API-CNT-23, API-CNT-24 | criteria AC-SEC-CNT03-32-02
 * @class ResolveUnansweredDto
 * In plain words: Names and checks the fields of API-CNT-23, API-CNT-24. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResolveUnansweredDto {
  // TODO: LLD says: (action: addAsAnswer or notRelevant, text, topic)
  // TODO: The fields of API-CNT-23 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field itemId (path) : string : required yes : An unanswered or model-answer item of the
  //       tenant
  // TODO: field action : addAsAnswer | notRelevant : required yes : Turns the item into a draft
  //       approved answer, or removes it from the list
  // TODO: field text : {en: string 10 to 1000, hi: string 0 to 1000} : required when addAsAnswer :
  //       English at least 10 characters; Hindi may be empty for a draft
  // TODO: field topic : string : required no : From the tenant's list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
