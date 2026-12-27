/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/connector-address-rules.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-003-BE-04
 * @story US-INT02-003
 * @contract none
 * @slice 3  @action AddressAllowList, OutsideAddresses  @kind policy
 */

/**
 * Class RTM: ST-INT02-003-BE-04 | US-INT02-003 | none | criteria none of its own (platform controls apply)
 * @class ConnectorAddressRules
 * @owasp A10 AC-SEC-INT02-X-21
 * Control (A10): Only addresses on the provider list or the configured allow list are called [Reuse AddressAllowList.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (tenant Administrator chooses a provider and saves the settings of a connector) in one small place, so that the services stay short.
 * @dependencies AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorAddressRules {

  /**
   * @story US-INT02-003  @contract none  @subtask ST-INT02-003-BE-04
   * In plain words: take every setting that holds an address (provider address, file transfer address).
   * @dependencies AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
   */
  assertAllowed(): void {
    // TODO: 1 Take every setting that holds an address (provider address, file transfer address).
    // TODO: 2 Accept it only when it is on the platform's provider list or on the configured allow
    //       list (AddressAllowList.assertAllowed) and it is a public https address.
    // TODO: 3 Refuse an address of an internal service or a private network (TenantAddressPolicy-style
    //       check) with 422 naming the field.
  }
}
