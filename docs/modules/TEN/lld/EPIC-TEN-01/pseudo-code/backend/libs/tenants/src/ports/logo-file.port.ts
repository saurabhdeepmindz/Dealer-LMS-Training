/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/logo-file.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-04
 * @story US-TEN01-002
 * @contract none
 * @slice 2  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-04 | US-TEN01-002 | none | criteria none of its own (platform controls apply)
 * @class LogoFilePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and FileAddressService.forStaff of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted and have the purpose tenant-logo; the address is short-lived and bound to the tenant.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LogoFilePort {

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-04
   * In plain words: contract of assertOwnedAccepted: input, answer and refusals as in the register of LLD section 3 (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and ...
   * @dependencies none
   */
  // TODO: Contract of assertOwnedAccepted: input, answer and refusals as in the register of LLD
  //       section 3 (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and
  //       FileAddressService.forStaff of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted
  //       and have the purpose tenant-logo; the address is short-lived and bound to the tenant.).
  assertOwnedAccepted(): unknown;

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-04
   * In plain words: contract of shortAddress: input, answer and refusals as in the register of LLD section 3 (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and ...
   * @dependencies none
   */
  // TODO: Contract of shortAddress: input, answer and refusals as in the register of LLD section 3
  //       (Bound in the admin-api module to StoredFileLinkChecker.assertOwnedAccepted and
  //       FileAddressService.forStaff of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted
  //       and have the purpose tenant-logo; the address is short-lived and bound to the tenant.).
  shortAddress(): unknown;
}
