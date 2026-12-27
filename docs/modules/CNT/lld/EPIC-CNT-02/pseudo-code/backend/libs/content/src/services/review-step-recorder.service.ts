/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/review-step-recorder.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-003-BE-03
 * @story US-CNT02-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-003-BE-03 | US-CNT02-003 | none (internal) | criteria AC-SEC-CNT02-30-02
 * @class ReviewStepRecorder
 * @owasp A01 AC-SEC-CNT02-30-02
 * Control (A01): Approval by a person who is not the named approver is refused and logged [Reuse HolderPolicy.assertHolder, AuditWriter.recordRefusal (LLD-EPIC-PLT-01)]
 * In plain words: Keeps the review steps of a question.
 * @dependencies HolderPolicy.assertHolder (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); ReviewStepRepository.sentBefore (ST-CNT02-003-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReviewStepRecorder {

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-03
   * In plain words: sends a question for review
   * @dependencies none
   */
  send(): void {
    // TODO: Check that an approver is named; write a sent step with the actor and time in the same
    //       transaction as the status change.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-03
   * In plain words: writes one review step
   * @dependencies none
   */
  record(): void {
    // TODO: Append a step (sent, returned, approved, published or archived) with the actor and time;
    //       steps are never changed.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-03
   * In plain words: allows only the named approver
   * @dependencies HolderPolicy.assertHolder (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  assertNamedApprover(): void {
    // TODO: HolderPolicy.assertHolder with the approver of the question; on refusal
    //       AuditWriter.recordRefusal and AccessDeniedException (AC-SEC-CNT02-30-02).
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-03
   * In plain words: checks an imported question was reviewed
   * @dependencies none
   */
  assertReviewed(): void {
    // TODO: An imported question needs an approved step before publish (point P-9); otherwise refuse
    //       with the standard 422.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-03
   * In plain words: read the time of the last sent step; QuestionFilterQuery marks late when it is older than 48 hours (set in StorageConfig-style setting, not in code).
   * @dependencies ReviewStepRepository.sentBefore (ST-CNT02-003-BE-05)
   */
  lateSince(): void {
    // TODO: Read the time of the last sent step; QuestionFilterQuery marks late when it is older than
    //       48 hours (set in StorageConfig-style setting, not in code).
  }
}
