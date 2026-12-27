/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/policies/unanswered-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-004-BE-02
 * @story US-CNT03-004
 * @contract none (internal)
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT03-004-BE-02 | US-CNT03-004 | none (internal) | criteria AC-SEC-CNT03-32-05
 * @class UnansweredListPolicy
 * @owasp A03 AC-SEC-CNT03-32-05
 * Control (A03): A sort or filter name not on the allowed list is refused [Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01)]
 * In plain words: Checks the list query of the review page (API-CNT-22).
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredListPolicy {

  /**
   * @story US-CNT03-004  @contract none (internal)  @subtask ST-CNT03-004-BE-02
   * In plain words: checks the sort name
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertSort(): void {
    // TODO: SortFilterWhitelist.assertSort with the allowed names of the tab (count, last date,
    //       status); anything else is refused (list of allowed names).
  }

  /**
   * @story US-CNT03-004  @contract none (internal)  @subtask ST-CNT03-004-BE-02
   * In plain words: checks status and period
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertFilter(): void {
    // TODO: SortFilterWhitelist.assertFilter for status and period; refuse an unknown value.
  }

  /**
   * @story US-CNT03-004  @contract none (internal)  @subtask ST-CNT03-004-BE-02
   * In plain words: checks the page size
   * @dependencies RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02)
   */
  assertPage(): void {
    // TODO: RequestLimitsPolicy.assertWithin refuses a page size over the limit; RateLimitGuard stays
    //       on the route.
  }
}
