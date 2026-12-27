/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/outside-addresses.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-11
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action extend  @kind config
 */

/**
 * Class RTM: ST-RWD01-010-BE-11 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class OutsideAddresses
 * In plain words: Holds the name of the loyalty target for each tenant.
 * @dependencies AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OutsideAddresses {
  // TODO: Named in the LLD: loyalty target name per tenant, set by the Tenant Administrator or the
  //       platform provider only
  // TODO: Add the name 'loyalty' to the outside address names; the address itself is the tenant's
  //       connector setting, written only by the Tenant Administrator or the platform provider.
  // TODO: A value typed in a request is never an address (AddressAllowList).
}
