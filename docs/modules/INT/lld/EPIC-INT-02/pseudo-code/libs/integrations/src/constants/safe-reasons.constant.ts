/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/constants/safe-reasons.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-005-BE-05
 * @story US-INT02-005
 * @contract none
 * @slice 5  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-005-BE-05 | US-INT02-005 | none | criteria none of its own (platform controls apply)
 * @class SafeReasons
 * In plain words: Does one job of the story: tenant Administrator tests a connection without exposing a secret.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SafeReasons {

  /**
   * @story US-INT02-005  @contract none  @subtask ST-INT02-005-BE-05
   * In plain words: return a fixed phrase for each outcome: pass 'connection works', login refused 'login refused', timeout 'no answer', other 'could not connect'.
   * @dependencies none
   */
  forOutcome(): void {
    // TODO: 1 Return a fixed phrase for each outcome: pass 'connection works', login refused 'login
    //       refused', timeout 'no answer', other 'could not connect'.
    // TODO: 2 The phrase never includes the provider's text, an address or a value.
  }
}
