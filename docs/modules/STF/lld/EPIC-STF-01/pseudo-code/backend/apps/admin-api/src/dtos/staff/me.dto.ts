/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/me.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-003-BE-02
 * @story US-STF01-003
 * @contract API-STA-08
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-003-BE-02 | US-STF01-003 | API-STA-08 | criteria none of its own (platform controls apply)
 * @class MeResultDto
 * In plain words: Names and checks the fields of API-STA-08. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MeResultDto {
  // TODO: LLD says: (result class: user, role, menu items)
  // TODO: The fields of API-STA-08 (name, type, required, rule):
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
