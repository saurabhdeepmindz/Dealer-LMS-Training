/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-registration.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-05
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-002-BE-05 | US-TNT01-002 | none | criteria AC-SEC-TNT01-43-02
 * @class TenantRegistrationService
 * In plain words: Creates the tenant row and its first state.
 * @dependencies ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); TenantRepository.insert (ST-TNT01-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantRegistrationService {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-05
   * In plain words: writes the tenant record
   * @dependencies ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); TenantRepository.insert (ST-TNT01-001-BE-07)
   */
  register(): void {
    // TODO: 1 Inside the caller's transaction: ShortCodePolicy.assertFormat and assertFree;
    //       TenantRepository.insert with state Active, region and language; return the tenant id.
    // TODO: 2 No write outside the transaction; the caller adds history, programme and first
    //       administrator.
  }
}
