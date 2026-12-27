/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stored-file-link-checker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-05
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-005-BE-05 | US-CNT01-005 | none (internal) | criteria AC-SEC-CNT01-28-02
 * @class StoredFileLinkChecker
 * In plain words: Does one job of the story: platform stores pictures and files and delivers them from the network (phase 1). In short: read the file of the tenant through FileStore (a file id of another tenant gives ContentNotFoundException).
 * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ContentNotFoundException (ST-CNT01-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StoredFileLinkChecker {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-05
   * In plain words: read the file of the tenant through FileStore (a file id of another tenant gives ContentNotFoundException).
   * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ContentNotFoundException (ST-CNT01-001-BE-07)
   */
  assertOwnedAccepted(): void {
    // TODO: 1 Read the file of the tenant through FileStore (a file id of another tenant gives
    //       ContentNotFoundException).
    // TODO: 2 State is accepted.
    // TODO: 3 Purpose matches the field (a picture field accepts a picture file only).
  }
}
