/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-footprint.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-05
 * @story US-TNT01-001
 * @contract none
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT01-001-BE-05 | US-TNT01-001 | none | criteria none of its own (platform controls apply)
 * @class TenantFootprintPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Dealer and customer counts per tenant; dealer counts come from DealerRepository.countByStatus (LLD-EPIC-TEN-02, ST-TEN02-001-BE-04); no customer count exists yet in LLD-EPIC-CUS-01 (point P-11); platform-scope read.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantFootprintPort {

  /**
   * @story US-TNT01-001  @contract none  @subtask ST-TNT01-001-BE-05
   * In plain words: contract of countsFor: input, answer and refusals as in the register of LLD section 3 (Dealer and customer counts per tenant; dealer counts come from DealerRepository.countByStatus ...
   * @dependencies none
   */
  // TODO: Contract of countsFor: input, answer and refusals as in the register of LLD section 3
  //       (Dealer and customer counts per tenant; dealer counts come from DealerRepository.countByStatus
  //       (LLD-EPIC-TEN-02, ST-TEN02-001-BE-04); no customer count exists yet in LLD-EPIC-CUS-01 (point
  //       P-11); platform-scope read.).
  countsFor(): unknown;
}
