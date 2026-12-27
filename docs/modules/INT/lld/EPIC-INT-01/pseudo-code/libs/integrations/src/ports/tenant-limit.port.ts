/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/ports/tenant-limit.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-006-BE-05
 * @story US-INT01-006
 * @contract none
 * @slice 6  @action -  @kind port
 */

/**
 * Class RTM: ST-INT01-006-BE-05 | US-INT01-006 | none | criteria none of its own (platform controls apply)
 * @class TenantLimitPort
 * In plain words: A named door to the call rate the tenant is allowed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantLimitPort {

  /**
   * @story US-INT01-006  @contract none  @subtask ST-INT01-006-BE-05
   * In plain words: input: tenantId. Answer: the highest calls-per-minute any one key of the tenant may have (a whole number).
   * @dependencies none
   */
  // TODO: 1 Input: tenantId. Answer: the highest calls-per-minute any one key of the tenant may have
  //       (a whole number).
  // TODO: 2 The platform administrator sets it in the tenant limits (EPIC-TNT-02); the real class
  //       comes from there.
  maxKeyRate(): unknown;
}
