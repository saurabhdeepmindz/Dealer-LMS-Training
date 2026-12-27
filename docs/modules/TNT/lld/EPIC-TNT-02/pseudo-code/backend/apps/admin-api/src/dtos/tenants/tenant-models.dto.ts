/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-02
 * @story US-TNT02-002
 * @contract API-PLT-09
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT02-002-BE-02 | US-TNT02-002 | API-PLT-09 | criteria AC-SEC-TNT02-45-04
 * @class TenantModelsDto
 * In plain words: Names and checks the fields of API-PLT-09. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantModelsDto {
  // TODO: LLD says: (request and result classes)
  // TODO: The fields of API-PLT-09 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field tenantId (path) : string : required yes : An existing tenant; a tenant that is not
  //       Active is refused
  // TODO: field mode : platform_default | own_set : required yes :
  // TODO: field set : {answerEngine, speechIn, speechOut, avatar, fallbackModel} : required for
  //       own_set : Every part from the catalogue; fallbackModel optional (the default set's is used when
  //       left out)
  // TODO: field providerKeys : {answerEngine, speechIn, speechOut: string} : required no : The
  //       tenant's own keys; stored in the secrets store, never returned
  // TODO: field version : integer : required yes : Stale value refused
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
