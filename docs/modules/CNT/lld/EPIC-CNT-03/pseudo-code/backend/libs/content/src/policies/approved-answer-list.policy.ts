/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/approved-answer-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-001-BE-08
 * @story US-CNT03-001
 * @contract none (internal)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT03-001-BE-08 | US-CNT03-001 | none (internal) | criteria AC-SEC-CNT03-31-01
 * @class ApprovedAnswerListPolicy
 * In plain words: Checks the list query of approved answers (API-CNT-18).
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApprovedAnswerListPolicy {

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-08
   * In plain words: checks the sort name
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertSort(): void {
    // TODO: SortFilterWhitelist.assertSort with the allowed names (code, topic, status, date); refuse
    //       any other.
  }

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-08
   * In plain words: checks status and topic
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertFilter(): void {
    // TODO: SortFilterWhitelist.assertFilter for status and topic; refuse an unknown value.
  }

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-08
   * In plain words: checks the page size
   * @dependencies RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertPage(): void {
    // TODO: RequestLimitsPolicy.assertWithin refuses a page size over the limit.
  }
}
