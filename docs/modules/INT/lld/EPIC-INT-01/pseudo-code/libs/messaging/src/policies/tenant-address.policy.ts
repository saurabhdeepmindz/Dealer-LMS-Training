/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/messaging/src/policies/tenant-address.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-05
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action OutsideAddresses  @kind policy
 */

/**
 * Class RTM: ST-INT01-010-BE-05 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class TenantAddressPolicy
 * @owasp A10 AC-SEC-INT01-X-23
 * Control (A10): A tenant-given address is refused unless it is a secure public address, at registration and at sending [New (request R-1: add to platform beside AddressAllowList)]
 * In plain words: Keeps one rule of the story (tenant Administrator registers web addresses and chooses events (Later phase)) in one small place, so that the services stay short. In short: parse the address; scheme must be https.
 * @dependencies OutsideAddresses.list (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantAddressPolicy {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-05
   * In plain words: parse the address; scheme must be https.
   * @dependencies OutsideAddresses.list (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03)
   */
  assertPublicHttps(): void {
    // TODO: 1 Parse the address; scheme must be https.
    // TODO: 2 Resolve the host and check every resolved address is public (not loopback, private,
    //       link-local, metadata or internal ranges).
    // TODO: 3 Throw the standard 422 with the field name when it fails; the check is run again at
    //       sending because a name can change its target.
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-05
   * In plain words: resolve the host name of the address to its IP addresses with a time limit (suggested 2 seconds).
   * @dependencies none
   */
  resolvePublic(): void {
    // TODO: 1 Resolve the host name of the address to its IP addresses with a time limit (suggested 2
    //       seconds).
    // TODO: 2 Return the list only when every address is public; a loopback, private, link-local,
    //       metadata or internal address makes the whole answer a refusal.
    // TODO: 3 Return the first public address so that the send step connects to the checked address
    //       and not to a second lookup.
  }
}
