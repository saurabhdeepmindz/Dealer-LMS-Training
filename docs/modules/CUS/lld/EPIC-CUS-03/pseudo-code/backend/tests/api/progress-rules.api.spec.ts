/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/progress-rules.api.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-004-IN-01
 * @story US-CUS03-004
 * @contract API-PRG-04 (owned by US-CUS02-005)
 * @slice 4  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS03-004-IN-01 | US-CUS03-004 | API-PRG-04 (owned by US-CUS02-005) | criteria none of its own (platform controls apply)
 * @class ProgressRulesApiSpec
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressRulesApiSpec {

  /**
   * @story US-CUS03-004  @contract API-PRG-04 (owned by US-CUS02-005)  @subtask ST-CUS03-004-IN-01
   * In plain words: runs the contract cases of API-PRG-04
   * @dependencies none
   */
  run(): void {
    // TODO: 1 Send the happy case of API-PRG-04 and check status, body shape and headers against the
    //       contract.
    // TODO: 2 Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422,
    //       locked 403 or not complete 409) and check the standard error body.
    // TODO: 3 Check no mobile number, name or internal id appears in any answer.
  }
}
