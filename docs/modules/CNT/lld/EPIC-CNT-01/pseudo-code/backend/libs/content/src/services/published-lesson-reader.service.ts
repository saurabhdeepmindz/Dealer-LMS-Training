/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/published-lesson-reader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-004-BE-04
 * @story US-CNT01-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-004-BE-04 | US-CNT01-004 | none (internal) | criteria none of its own (platform controls apply)
 * @class PublishedLessonReader
 * In plain words: The read door of the customer learning library for lessons.
 * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); LessonVersionStore.readPublished (ST-CNT01-003-BE-02); LessonRepository.treeRows (ST-CNT01-002-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishedLessonReader {

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-04
   * In plain words: lists the published lessons of a stage
   * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  listPublished(): void {
    // TODO: Read the published lessons of the stage in customer order for the tenant of TenantContext;
    //       return id, title and picture reference, never a draft.
  }

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-04
   * In plain words: call LessonVersionStore.readPublished for the tenant of the customer session (TenantContext.requireTenant); a lesson that is draft, inReview or deleted is never returned. listPublished ...
   * @dependencies LessonVersionStore.readPublished (ST-CNT01-003-BE-02); LessonRepository.treeRows (ST-CNT01-002-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  openPublished(): void {
    // TODO: Call LessonVersionStore.readPublished for the tenant of the customer session
    //       (TenantContext.requireTenant); a lesson that is draft, inReview or deleted is never returned.
    //       listPublished gives the published lessons of one stage in order.
  }
}
