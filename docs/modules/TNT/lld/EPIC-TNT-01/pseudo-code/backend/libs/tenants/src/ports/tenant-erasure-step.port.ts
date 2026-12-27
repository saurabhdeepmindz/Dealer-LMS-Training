/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-erasure-step.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-03
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT01-006-BE-03 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class TenantErasureStepPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must be repeatable.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantErasureStepPort {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-03
   * In plain words: contract of name: input, answer and refusals as in the register of LLD section 3 (Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must ...
   * @dependencies none
   */
  // TODO: Contract of name: input, answer and refusals as in the register of LLD section 3 (Each
  //       library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must
  //       be repeatable.).
  name(): unknown;

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-03
   * In plain words: contract of erase: input, answer and refusals as in the register of LLD section 3 (Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must ...
   * @dependencies none
   */
  // TODO: Contract of erase: input, answer and refusals as in the register of LLD section 3 (Each
  //       library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must
  //       be repeatable.).
  erase(): unknown;
}
