/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/update-stage.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-001-BE-10
 * @story US-CNT01-001
 * @contract API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT01-001-BE-10 | US-CNT01-001 | API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04 | criteria AC-SEC-CNT01-27-05
 * @class UpdateStageDto
 * In plain words: Names and checks the fields of API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UpdateStageDto {
  // TODO: LLD says: (name or move, not both)
  // TODO: name is the English name (name_en); nameHi is optional, 2 to 40, the Hindi name (name_hi).
  // TODO: The fields of API-CNT-01 (name, type, required, rule):
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
