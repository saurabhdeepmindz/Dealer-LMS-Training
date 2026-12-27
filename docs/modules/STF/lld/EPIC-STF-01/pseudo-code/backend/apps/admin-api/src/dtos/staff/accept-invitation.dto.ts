/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-006-BE-02
 * @story US-STF01-006
 * @contract API-STA-07
 * @slice 6  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-006-BE-02 | US-STF01-006 | API-STA-07 | criteria AC-SEC-STF01-25-02
 * @class AcceptInvitationRequestDto
 * In plain words: Names and checks the fields of API-STA-07. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AcceptInvitationRequestDto {
  // TODO: LLD says: (request class)
  // TODO: The fields of API-STA-07 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field token : string : required yes : From the invitation e-mail; works once
  // TODO: field password : string, 12 to 128 : required yes : Same password policy as a reset
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
