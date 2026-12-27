/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-template-checker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-006-BE-04
 * @story US-CNT01-006
 * @contract none (internal)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-006-BE-04 | US-CNT01-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class ContentTemplateChecker
 * In plain words: Checks every row and file of the template before anything is written.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentTemplateChecker {

  /**
   * @story US-CNT01-006  @contract none (internal)  @subtask ST-CNT01-006-BE-04
   * In plain words: collects every wrong row and file
   * @dependencies none
   */
  check(): void {
    // TODO: 1 For each row check the required fields, the language tags, the lengths and that every
    //       named picture file exists in the template; keep each finding with its row.
    // TODO: 2 Return the list; an empty list means the template may be loaded (AC-SEC-CNT01-X-02).
  }
}
