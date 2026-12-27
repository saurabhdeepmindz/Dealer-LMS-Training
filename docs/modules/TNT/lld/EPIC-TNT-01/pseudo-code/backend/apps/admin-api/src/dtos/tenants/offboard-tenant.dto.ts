/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-02
 * @story US-TNT01-005
 * @contract API-PLT-06
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT01-005-BE-02 | US-TNT01-005 | API-PLT-06 | criteria AC-SEC-TNT01-44-05
 * @class OffboardTenantDto
 * In plain words: Names and checks the fields of API-PLT-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OffboardTenantDto {
  // TODO: LLD says: (request class: reason, typed code)
  // TODO: The fields of API-PLT-06 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field tenantId (path) : string : required yes : An Active or Suspended tenant
  // TODO: field reason : string 1 to 500 : required yes : Plain text
  // TODO: field tenantCode : string : required yes : Must equal the tenant's short code (compared
  //       without case)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
