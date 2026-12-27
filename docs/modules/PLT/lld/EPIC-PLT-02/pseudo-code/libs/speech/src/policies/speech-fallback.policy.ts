/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/speech/src/policies/speech-fallback.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-009-BE-03
 * @story US-PLT02-009
 * @contract none (platform)
 * @slice 9  @action new  @kind policy
 */

/**
 * Class RTM: ST-PLT02-009-BE-03 | US-PLT02-009 | none (platform) | criteria none of its own (platform controls apply)
 * @class SpeechFallbackPolicy
 * In plain words: Keeps one rule of the story (the assistant's speech and text-message providers fail without stopping the programme) in one small place, so that the services stay short. In short: if the speech call timed out, failed or the breaker is open: textOnly with a reason code (logged, not shown); otherwise spoken. The text answer is always returned first.
 * @dependencies ProviderCallPolicy.forTarget (ST-PLT02-009-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechFallbackPolicy {

  /**
   * @story US-PLT02-009  @contract none (platform)  @subtask ST-PLT02-009-BE-03
   * In plain words: if the speech call timed out, failed or the breaker is open: textOnly with a reason code (logged, not shown); otherwise spoken. The text answer is always returned first.
   * @dependencies ProviderCallPolicy.forTarget (ST-PLT02-009-BE-01)
   */
  decide(): void {
    // TODO: If the speech call timed out, failed or the breaker is open: textOnly with a reason code
    //       (logged, not shown); otherwise spoken. The text answer is always returned first.
  }
}
