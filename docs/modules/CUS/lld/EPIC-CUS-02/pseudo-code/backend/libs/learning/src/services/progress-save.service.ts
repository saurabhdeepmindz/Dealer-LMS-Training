/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress-save.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-005-BE-04
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS02-005-BE-04 | US-CUS02-005 | API-PRG-04 | criteria AC-SEC-CUS-02-X-02, AC-SEC-CUS-02-X-05
 * @class ProgressSaveService
 * @owasp A01 AC-SEC-CUS-02-X-02
 * @owasp A02 AC-SEC-CUS-02-X-05
 * Control (A01): A progress save with another customer's identifier changes nothing of that customer [Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)]
 * Control (A02): Progress is encrypted at rest when saved [Reuse EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform saves progress after every step. In short: LessonReaderPort.find inside the tenant; a lesson of another tenant or unknown gives LessonNotFoundException (404, LLD-EPIC-CUS-03).
 * @dependencies LessonReaderPort.find (ST-CUS02-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ProgressRepository.findForUpdate (ST-CUS02-004-BE-05); LaterWinsPolicy.resolve (ST-CUS02-005-BE-05); LessonProgressService.applyStep (other epic or framework); ProgressRepository.upsertStep (ST-CUS02-004-BE-05); StageStatePort.refresh (ST-CUS02-004-BE-06); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressSaveService {

  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-04
   * In plain words: LessonReaderPort.find inside the tenant; a lesson of another tenant or unknown gives LessonNotFoundException (404, LLD-EPIC-CUS-03).
   * @dependencies LessonReaderPort.find (ST-CUS02-005-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ProgressRepository.findForUpdate (ST-CUS02-004-BE-05); LaterWinsPolicy.resolve (ST-CUS02-005-BE-05); LessonProgressService.applyStep (other epic or framework); ProgressRepository.upsertStep (ST-CUS02-004-BE-05); StageStatePort.refresh (ST-CUS02-004-BE-06); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02)
   */
  save(): void {
    // TODO: 1 LessonReaderPort.find inside the tenant; a lesson of another tenant or unknown gives
    //       LessonNotFoundException (404, LLD-EPIC-CUS-03).
    // TODO: 2 In one TransactionHelper.run: ProgressRepository.findForUpdate (row lock); the state
    //       chosen by LaterWinsPolicy.resolve (the later saved result wins, a lesson already done never goes
    //       back); LessonProgressService.applyStep for the tip rules (a wrong state or tip number is refused
    //       naming the field); ProgressRepository.upsertStep; then StageStatePort.refresh so that the stage
    //       state is written with the step. Nothing is half saved.
    //       completed_at is set when the state first becomes done and is never changed afterwards.
    // TODO: 3 The row is held against the customer id inside the tenant and is encrypted at rest
    //       (storage level).
    // TODO: 4 Return the saved state with the stage state.
  }
}
