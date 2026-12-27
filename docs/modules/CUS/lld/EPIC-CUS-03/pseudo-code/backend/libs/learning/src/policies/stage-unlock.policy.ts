/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-unlock.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-002-BE-02
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS03-002-BE-02 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageUnlockPolicy
 * @owasp A01 AC-SEC-CUS-05-03
 * @owasp A04 AC-SEC-CUS-05-06
 * Control (A01): A locked stage is refused on a direct call: the lock is a server rule [New (epic-specific stage lock, thrown as AccessDeniedException of LLD-EPIC-PLT-01)]
 * Control (A04): A failed setting or permission lookup refuses (fail closed) [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform works out each stage's state, the next step and the unlock order) in one small place, so that the services stay short. In short: read the unlock switch (ProgrammeSettingsPort.read).
 * @dependencies ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); StageStateRepository.listByCustomer (ST-CUS03-002-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); StageUnlockPolicy.isOpen (ST-CUS03-002-BE-02); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageUnlockPolicy {

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-02
   * In plain words: read the unlock switch (ProgrammeSettingsPort.read).
   * @dependencies ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); StageStateRepository.listByCustomer (ST-CUS03-002-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
   */
  isOpen(): void {
    // TODO: 1 Read the unlock switch (ProgrammeSettingsPort.read).
    // TODO: 2 When the order is off every visible stage is open.
    // TODO: 3 Otherwise a stage is open when the one before it is done.
    // TODO: 4 Run inside FailClosedRunner.run: when the setting or the stage lookup fails the answer
    //       is closed and PolicyLookupException is raised.
  }

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-02
   * In plain words: call isOpen.
   * @dependencies StageUnlockPolicy.isOpen (ST-CUS03-002-BE-02); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  assertOpen(): void {
    // TODO: 1 Call isOpen.
    // TODO: 2 When closed, throw StageLockedException (a 403 built on AccessDeniedException) and write
    //       AuditWriter.recordRefusal; the answer does not say whether the stage exists. The lock is a
    //       server rule, not only a screen rule.
  }

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-02
   * In plain words: works out which stages are open
   * @dependencies none
   */
  openStages(): void {
    // TODO: 1 Take the visible stages in the tenant order and the stage states.
    // TODO: 2 The first stage is open; a later stage is open only when the one before it is done.
    // TODO: 3 Return the open stage ids; a stage with a skipped tip is not done.
  }
}
