/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/tenant-address.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-004-BE-03
 * @story US-TEN02-004
 * @contract none
 * @slice 4  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN02-004-BE-03 | US-TEN02-004 | none | criteria none of its own (platform controls apply)
 * @class TenantAddressPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantAddressPort {

  /**
   * @story US-TEN02-004  @contract none  @subtask ST-TEN02-004-BE-03
   * In plain words: contract of baseAddress: input, answer and refusals as in the register of LLD section 3 (owner epic).
   * @dependencies none
   */
  // TODO: Contract of baseAddress: input, answer and refusals as in the register of LLD section 3
  //       (owner epic).
  baseAddress(): unknown;
}
