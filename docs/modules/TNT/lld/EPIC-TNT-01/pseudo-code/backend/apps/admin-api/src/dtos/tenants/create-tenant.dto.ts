/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-02
 * @story US-TNT01-002
 * @contract API-PLT-02
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT01-002-BE-02 | US-TNT01-002 | API-PLT-02 | criteria AC-SEC-TNT01-43-02, AC-SEC-TNT01-43-03
 * @class CreateTenantDto
 * In plain words: Names and checks the fields of API-PLT-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantDto {
  // TODO: LLD says: (request and result classes)
  // TODO: The fields of API-PLT-02 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field companyName : string 2 to 120 : required yes : Trading name of the manufacturer; plain
  //       text
  // TODO: field shortCode : string, 3 to 6 letters : required yes : Letters only, stored upper case,
  //       compared without case; a reserved list such as ADMIN is refused (open point P-7)
  // TODO: field region : india : required yes : India is the only value now; stored so more can be
  //       added later
  // TODO: field defaultLanguage : en | hi | en_hi : required yes : English, Hindi, or English and
  //       Hindi
  // TODO: field programmeName : string 2 to 80 : required yes : The name customers see
  // TODO: field useDefaultModels : boolean : required no : true: the platform default models and
  //       avatar (the only choice at creation)
  // TODO: field firstAdministrator : {name: string 2 to 80, email: e-mail} : required yes : Also the
  //       primary contact (open point P-4); invited through API-ACC-02 logic
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
