/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/answer-change-summary.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-002-BE-05
 * @story US-CNT03-002
 * @contract none (internal)
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT03-002-BE-05 | US-CNT03-002 | none (internal) | criteria AC-SEC-CNT03-31-08
 * @class AnswerChangeSummary
 * In plain words: Describes what changed between two versions of an answer for the audit entry.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerChangeSummary {

  /**
   * @story US-CNT03-002  @contract none (internal)  @subtask ST-CNT03-002-BE-05
   * In plain words: builds the old and new value
   * @dependencies none
   */
  between(): void {
    // TODO: Compare question, text in each language, topic and status of the two versions; return the
    //       changed fields with old and new value, no more.
  }
}
