/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/background-worker/src/processors/question-import-load.handler.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-07
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-005-BE-07 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class QuestionImportLoadHandler
 * In plain words: The worker handler of the import load job.
 * @dependencies QuestionImportLoader.writeAll (ST-CNT02-005-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); QuestionImportLoader.finish (ST-CNT02-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionImportLoadHandler {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-07
   * In plain words: runs the load job for one import
   * @dependencies QuestionImportLoader.writeAll (ST-CNT02-005-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); QuestionImportLoader.finish (ST-CNT02-005-BE-01)
   */
  handle(): void {
    // TODO: 1 Registered with JobConsumer by message type question-import.load; MessageDedupe.claim
    //       drops a repeat message.
    // TODO: 2 Run QuestionImportLoader.writeAll inside TenantContext.run(tenant of the message); on
    //       success QuestionImportLoader.finish with the counts.
    // TODO: 3 On any failure the transaction is undone, the import is set Failed with the reason and
    //       finish writes the refused result (AC-SEC-CNT02-40-09).
  }
}
