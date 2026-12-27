/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-03
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS02-004-BE-03 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-02, AC-SEC-CUS-20-02
 * @class ProgressService
 * @owasp A01 AC-SEC-CUS-02-X-02
 * @owasp A01 AC-SEC-CUS-20-02
 * Control (A01): A progress read with another customer's identifier returns nothing of that customer (held against the Customer ID inside the tenant) [Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)]
 * Control (A01): Changing the customer or tenant identifier in a request returns only the signed-in customer's own record [Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform returns my progress, scores and rewards on any device. In short: customer and tenant from the verified session only (TenantContext.requireTenant); a customer or tenant id sent by the caller is ignored.
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ProgressRepository.listByCustomer (ST-CUS02-004-BE-05); StageStatePort.statesFor (ST-CUS02-004-BE-06); ResultsPort.scoresFor (ST-CUS02-004-BE-08); CertificateStatePort.isEarned (ST-CUS02-004-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressService {

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-03
   * In plain words: customer and tenant from the verified session only (TenantContext.requireTenant); a customer or tenant id sent by the caller is ignored.
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ProgressRepository.listByCustomer (ST-CUS02-004-BE-05); StageStatePort.statesFor (ST-CUS02-004-BE-06); ResultsPort.scoresFor (ST-CUS02-004-BE-08); CertificateStatePort.isEarned (ST-CUS02-004-BE-10)
   */
  read(): void {
    // TODO: 1 Customer and tenant from the verified session only (TenantContext.requireTenant); a
    //       customer or tenant id sent by the caller is ignored.
    // TODO: 2 ProgressRepository.listByCustomer (tenant filter by BaseModel.forTenant).
    // TODO: 3 StageStatePort.statesFor for stage states, percent and next step (implemented by
    //       StageProgressService and NextStepPicker of EPIC-CUS-03; the stage rules are theirs).
    // TODO: 4 ResultsPort.scoresFor and rewardsFor.
    // TODO: 5 CertificateStatePort.isEarned.
    // TODO: 6 Compose percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages, next,
    //       scores, rewards, certificateEarned.
  }
}
