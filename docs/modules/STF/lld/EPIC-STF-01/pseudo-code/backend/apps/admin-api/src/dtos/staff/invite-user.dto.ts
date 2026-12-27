/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/invite-user.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-02
 * @story US-STF01-005
 * @contract API-ACC-02
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-005-BE-02 | US-STF01-005 | API-ACC-02 | criteria AC-SEC-STF01-39-04
 * @class InviteUserRequestDto
 * In plain words: Names and checks the fields of API-ACC-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InviteUserRequestDto {
  // TODO: LLD says: (request and result classes)
  // TODO: The fields of API-ACC-02 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field name : string 2 to 80 : required yes : Not in the contract file; the HF page asks for
  //       'Full name' (see the notes)
  // TODO: field email : string, e-mail format : required yes : New: not used by any user
  // TODO: field role : tenant_administrator | content_owner : required yes : At the caller's level or
  //       below
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
