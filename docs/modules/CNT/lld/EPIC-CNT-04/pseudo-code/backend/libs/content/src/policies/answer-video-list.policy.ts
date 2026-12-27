/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/answer-video-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-001-BE-04
 * @story US-CNT04-001
 * @contract none (internal)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT04-001-BE-04 | US-CNT04-001 | none (internal) | criteria AC-SEC-CNT04-48-06, AC-SEC-CNT04-48-10
 * @class AnswerVideoListPolicy
 * @owasp A03 AC-SEC-CNT04-48-06
 * @owasp A04 AC-SEC-CNT04-48-10
 * Control (A03): A sort or filter name not on the allowed list is refused [Reuse SortFilterWhitelist.assertSort, SearchTerm.toLikePattern (LLD-EPIC-PLT-01)]
 * Control (A04): A request beyond the file size, page size or rate is refused or limited with the standard error [Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Checks the list query of answer videos (API-CNT-25).
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoListPolicy {

  /**
   * @story US-CNT04-001  @contract none (internal)  @subtask ST-CNT04-001-BE-04
   * In plain words: SortFilterWhitelist checks sort (title, language, length, state) and filters (category, language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size ...
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertSort(): void {
    // TODO: SortFilterWhitelist checks sort (title, language, length, state) and filters (category,
    //       language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size
    //       over 100 (limit); RateLimitGuard on the route.
  }

  /**
   * @story US-CNT04-001  @contract none (internal)  @subtask ST-CNT04-001-BE-04
   * In plain words: checks the filters
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertFilter(): void {
    // TODO: SortFilterWhitelist.assertFilter for category, language and status; refuse an unknown
    //       value.
  }

  /**
   * @story US-CNT04-001  @contract none (internal)  @subtask ST-CNT04-001-BE-04
   * In plain words: SortFilterWhitelist checks sort (title, language, length, state) and filters (category, language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size ...
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertPage(): void {
    // TODO: SortFilterWhitelist checks sort (title, language, length, state) and filters (category,
    //       language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size
    //       over 100 (limit); RateLimitGuard on the route.
  }
}
