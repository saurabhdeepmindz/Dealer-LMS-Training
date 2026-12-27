/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/ports/tenant-limit.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-006-BE-06
 * @story US-INT01-006
 * @contract none
 * @slice 6  @action -  @kind fake
 */

/**
 * Class RTM: ST-INT01-006-BE-06 | US-INT01-006 | none | criteria none of its own (platform controls apply)
 * @class FixedTenantLimit
 * In plain words: A stand-in that returns one fixed limit.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FixedTenantLimit {

  /**
   * @story US-INT01-006  @contract none  @subtask ST-INT01-006-BE-06
   * In plain words: return the number given at construction, or 600 per minute (suggested) when none is given, for every tenant.
   * @dependencies none
   */
  maxKeyRate(): void {
    // TODO: Return the number given at construction, or 600 per minute (suggested) when none is given,
    //       for every tenant.
  }
}
