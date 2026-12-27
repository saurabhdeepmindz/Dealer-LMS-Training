/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-option-rules.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-02
 * @story US-CNT02-002
 * @contract none (internal)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT02-002-BE-02 | US-CNT02-002 | none (internal) | criteria AC-SEC-CNT02-30-04
 * @class QuestionOptionRules
 * @owasp A03 AC-SEC-CNT02-30-04
 * Control (A03): A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type not on the list) is refused naming the field [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: The rules of the options of one question.
 * @dependencies VehicleTypeListPort.allowed (ST-CNT02-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionOptionRules {

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-02
   * In plain words: checks the three options
   * @dependencies none
   */
  assertOptions(): void {
    // TODO: 1 Every option has text in English; no two options are equal in one language; the number
    //       of options is the one setting (three, point P-1).
    // TODO: 2 Collect all findings and throw one standard 422 that names each field.
  }

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-02
   * In plain words: checks the correct option
   * @dependencies none
   */
  assertCorrect(): void {
    // TODO: The correct option is a whole number from 1 to the option count; anything else is refused
    //       with the field name correctOption (AC-SEC-CNT02-30-04).
  }

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-02
   * In plain words: VehicleTypeListPort.allowed(tenant) gives the list of vehicle types; any other value is refused. Option count is one setting (three), point P-1.
   * @dependencies VehicleTypeListPort.allowed (ST-CNT02-002-BE-04)
   */
  assertVehicleType(): void {
    // TODO: VehicleTypeListPort.allowed(tenant) gives the list of vehicle types; any other value is
    //       refused. Option count is one setting (three), point P-1.
  }
}
