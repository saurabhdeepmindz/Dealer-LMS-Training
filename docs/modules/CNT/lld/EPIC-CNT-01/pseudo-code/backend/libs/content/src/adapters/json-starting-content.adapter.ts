/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/json-starting-content.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-006-BE-06
 * @story US-CNT01-006
 * @contract none (internal)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-006-BE-06 | US-CNT01-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class JsonStartingContentAdapter
 * In plain words: Reads the starting content template (TBD-CNT01-03 stand-in).
 * @dependencies StartingContentSourcePort.read (ST-CNT01-006-BE-05); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class JsonStartingContentAdapter {

  /**
   * @story US-CNT01-006  @contract none (internal)  @subtask ST-CNT01-006-BE-06
   * In plain words: reads the template into rows
   * @dependencies StartingContentSourcePort.read (ST-CNT01-006-BE-05); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04)
   */
  read(): void {
    // TODO: 1 Implement StartingContentSourcePort.read: read the template file with
    //       PlainDataReader.parse and return stage, lesson, question, answer and model rows in file order.
    // TODO: 2 Never write: the loader checks and writes. The real template reader is built by the
    //       owner of the template (TBD-CNT01-03); this class is the stand-in behind the port.
  }
}
