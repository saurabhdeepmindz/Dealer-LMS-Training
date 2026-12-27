/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-003-BE-02
 * @story US-CUS06-003
 * @contract none
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS06-003-BE-02 | US-CUS06-003 | none | criteria none of its own (platform controls apply)
 * @class AttemptParamsDto
 * In plain words: Checks the path value of the attempt routes (API-ASM-03).
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AttemptService.getForCustomer (ST-CUS06-003-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptParamsDto {

  /**
   * @story US-CUS06-003  @contract none  @subtask ST-CUS06-003-BE-02
   * In plain words: accepts one attempt id and nothing else
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AttemptService.getForCustomer (ST-CUS06-003-BE-03)
   */
  schema(): void {
    // TODO: 1 Declare attemptId as a UUID taken from the path; every other field or query value is
    //       refused by StrictValidationPipe.
    // TODO: 2 The id is only a lookup key: AttemptService.getForCustomer still checks that the attempt
    //       belongs to the signed-in customer (AC-SEC-CUS-12-02).
  }
}
