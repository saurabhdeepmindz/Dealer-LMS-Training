/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/policies/model-set.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-05
 * @story US-TNT02-001
 * @contract none
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-TNT02-001-BE-05 | US-TNT02-001 | none | criteria AC-SEC-TNT02-45-04
 * @class ModelSetPolicy
 * @owasp A03 AC-SEC-TNT02-45-04
 * Control (A03): A wrong type or an unknown catalogue id is refused with a field error and nothing is stored [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Checks that a model set is complete and valid.
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelSetPolicy {

  /**
   * @story US-TNT02-001  @contract none  @subtask ST-TNT02-001-BE-05
   * In plain words: refuses a set with a missing or unknown part
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertValid(): void {
    // TODO: 1 All four parts (speech to text, language model, text to speech, avatar) must exist in
    //       the active catalogue; the voice length is a whole number from 30 to 1800.
    // TODO: 2 Throw ValidationFailedException with the field names; a key from the body never decides
    //       the catalogue (AC-SEC-TNT02-45-01).
  }
}
