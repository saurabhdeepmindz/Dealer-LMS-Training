/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-step.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-004-BE-03
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS03-004-BE-03 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipStepPolicy
 * @owasp A03 AC-SEC-CUS-06-03
 * Control (A03): A wrong state or a tip number outside the lesson is refused naming the field [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen) in one small place, so that the services stay short. In short: reject a state outside seen, skipped, done and a tip index outside the lesson with ValidationFailedException naming the field.
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TipStepPolicy {

  /**
   * @story US-CUS03-004  @contract none  @subtask ST-CUS03-004-BE-03
   * In plain words: reject a state outside seen, skipped, done and a tip index outside the lesson with ValidationFailedException naming the field.
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  assertStep(): void {
    // TODO: Reject a state outside seen, skipped, done and a tip index outside the lesson with
    //       ValidationFailedException naming the field.
  }
}
