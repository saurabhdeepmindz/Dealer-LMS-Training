/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-publish.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-004-BE-01
 * @story US-CNT01-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-004-BE-01 | US-CNT01-004 | none (internal) | criteria AC-SEC-CNT01-28-08
 * @class LessonPublishService
 * In plain words: Does one job of the story: platform publishes, unpublishes and deletes a lesson (phase 1). In short: read the lesson (LessonRepository.findForTenant).
 * @dependencies PublishPolicy.assertMayPublish (ST-CNT01-004-BE-03); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); HindiRulePolicy.assertReadyToPublish (ST-CNT01-003-BE-05); LessonVersionStore.markPublished (ST-CNT01-003-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LessonRepository.retire (ST-CNT01-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonPublishService {

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-01
   * In plain words: read the lesson (LessonRepository.findForTenant).
   * @dependencies PublishPolicy.assertMayPublish (ST-CNT01-004-BE-03); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); HindiRulePolicy.assertReadyToPublish (ST-CNT01-003-BE-05); LessonVersionStore.markPublished (ST-CNT01-003-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  publish(): void {
    // TODO: 1 Read the lesson (LessonRepository.findForTenant).
    // TODO: 2 PublishPolicy.assertMayPublish (role may publish).
    // TODO: 3 StatusTransitionPolicy.assertAllowed(LessonTransitions.table, from, to) (only allowed
    //       steps).
    // TODO: 4 HindiRulePolicy.assertReadyToPublish (422 names the Hindi field).
    // TODO: 5 In TransactionHelper.run: set status published, LessonVersionStore.markPublished,
    //       AuditWriter.record.
  }

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-01
   * In plain words: same checks, step published to draft.
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  unpublish(): void {
    // TODO: 1 Same checks, step published to draft.
    // TODO: 2 The published version stays in the history; customers no longer see the lesson at once.
    // TODO: 3 Audit entry.
  }

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-01
   * In plain words: A published lesson is unpublished first, then retired, in one transaction (point P-5).
   * @dependencies LessonRepository.retire (ST-CNT01-002-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  remove(): void {
    // TODO: 1 A published lesson is unpublished first, then retired, in one transaction (point P-5).
    // TODO: 2 LessonRepository.retire sets status deleted; no version is removed.
    // TODO: 3 Audit entry. Answer 204.
  }
}
