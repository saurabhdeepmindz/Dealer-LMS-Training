/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-version.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-04
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-003-BE-04 | US-CNT01-003 | none (internal) | criteria AC-SEC-CNT01-28-07
 * @class ContentVersionService
 * In plain words: The one version rule of every content type (T5).
 * @dependencies ContentVersionConflictException (ST-CNT01-003-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentVersionService {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-04
   * In plain words: refuses a save made on an older version
   * @dependencies ContentVersionConflictException (ST-CNT01-003-BE-08)
   */
  assertBase(): void {
    // TODO: Compare the stored current version with the base version of the request; when the stored
    //       one is newer throw ContentVersionConflictException (HTTP 409).
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-04
   * In plain words: gives the number of the new version
   * @dependencies none
   */
  nextNumber(): void {
    // TODO: Return the stored current version plus one; a version row is never updated or removed
    //       (AC-SEC-CNT01-28-07).
  }
}
