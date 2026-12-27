/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-003-BE-02
 * @story US-TNT02-003
 * @contract API-PLT-11
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT02-003-BE-02 | US-TNT02-003 | API-PLT-11 | criteria AC-SEC-TNT02-46-04
 * @class TenantLimitsDto
 * In plain words: Names and checks the fields of API-PLT-11. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantLimitsDto {
  // TODO: LLD says: (request and result classes)
  // TODO: The fields of API-PLT-11 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field tenantId (path) : string : required yes : An existing tenant
  // TODO: field limits : {assistantQuestions, languageModelCalls, speechMinutes}: whole number from 0,
  //       or null : required no : null clears the limit ('No limit set'); 0 means the capability is not
  //       allowed (open point P-6)
  // TODO: field switches : {languageModelFallback, whatsappSharing, publicApiAccess}: boolean :
  //       required no : Per tenant only
  // TODO: field voiceLengthSeconds : integer 30 to 1800 : required no : 'From 30 to 1800'
  // TODO: field version : integer : required yes : Stale value refused as a conflict
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
