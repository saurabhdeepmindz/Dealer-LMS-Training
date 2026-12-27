/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/picture-zip-reader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-04
 * @story US-CNT02-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-004-BE-04 | US-CNT02-004 | none (internal) | criteria AC-SEC-CNT02-40-05
 * @class PictureZipReader
 * @owasp A08 AC-SEC-CNT02-40-05
 * Control (A08): A zip entry with a path outside the intake area, too many or too large files and nested zips are refused [New: no platform class reads archives (point P-3); limits come from storage settings of EPIC-CNT-01]
 * In plain words: Safe reader of the optional picture zip (point P-3).
 * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); FileStore (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PictureZipReader {

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-04
   * In plain words: opens the zip without writing to disk
   * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04)
   */
  open(): void {
    // TODO: Open the stored zip from FileStore.get as a stream; refuse a file that is not a zip.
  }

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-04
   * In plain words: refuses an unsafe zip
   * @dependencies none
   */
  assertSafe(): void {
    // TODO: 1 Before any entry is read refuse a path with .. or an absolute path, more entries than
    //       the limit, an entry or a total above the size limit, and an entry that is itself a zip
    //       (AC-SEC-CNT02-40-05).
    // TODO: 2 Limits come from StorageConfig.
  }

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-04
   * In plain words: reads one picture entry
   * @dependencies FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); FileStore (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04)
   */
  readEntry(): void {
    // TODO: Read the named entry in memory, up to its limit; hand the bytes to FileChecker and
    //       FileStore like any other upload.
  }
}
