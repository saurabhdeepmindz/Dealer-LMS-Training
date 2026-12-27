/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/change-role.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-008-BE-02
 * @story US-STF01-008
 * @contract API-ACC-04
 * @slice 8  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-008-BE-02 | US-STF01-008 | API-ACC-04 | criteria none of its own (platform controls apply)
 * @class ChangeRoleRequestDto
 * In plain words: Names and checks the fields of API-ACC-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChangeRoleRequestDto {
  // TODO: LLD says: (request class; deactivate and reactivate take the path only)
  // TODO: The fields of API-ACC-04 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field userId (path) : string : required yes : A user of the caller's own tenant
  // TODO: field role : tenant_administrator | content_owner : required yes : At the caller's level or
  //       below
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
