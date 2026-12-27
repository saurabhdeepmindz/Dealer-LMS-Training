/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/policies/key-status.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-006-BE-01
 * @story US-INT01-006
 * @contract none
 * @slice 6  @action StatusTransitionPolicy, TransitionTable, IllegalTransitionException  @kind policy
 */

/**
 * Class RTM: ST-INT01-006-BE-01 | US-INT01-006 | none | criteria none of its own (platform controls apply)
 * @class KeyStatusPolicy
 * @owasp A04 AC-SEC-INT01-X-12
 * Control (A04): A revoked key or a retired version is refused and its status never goes back [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Keeps the rules of the key status in one place.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class KeyStatusPolicy {

  /**
   * @story US-INT01-006  @contract none  @subtask ST-INT01-006-BE-01
   * In plain words: allow a call only when status is active and, where an expiry is set, the expiry is in the future.
   * @dependencies none
   */
  assertUsable(): void {
    // TODO: 1 Allow a call only when status is active and, where an expiry is set, the expiry is in
    //       the future.
    // TODO: 2 Anything else is refused with the one neutral answer used for an unknown key.
  }

  /**
   * @story US-INT01-006  @contract none  @subtask ST-INT01-006-BE-01
   * In plain words: allow a change of actions or rate only for an active key; for a revoked key throw KeyRevokedException (409, nothing changes).
   * @dependencies none
   */
  assertChangeAllowed(): void {
    // TODO: Allow a change of actions or rate only for an active key; for a revoked key throw
    //       KeyRevokedException (409, nothing changes).
  }
}
