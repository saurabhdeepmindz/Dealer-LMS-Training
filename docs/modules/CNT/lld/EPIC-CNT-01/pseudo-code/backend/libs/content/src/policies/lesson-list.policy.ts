/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/lesson-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-002-BE-07
 * @story US-CNT01-002
 * @contract none (internal)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-002-BE-07 | US-CNT01-002 | none (internal) | criteria AC-SEC-CNT01-27-06, AC-SEC-CNT01-27-08
 * @class LessonListPolicy
 * @owasp A03 AC-SEC-CNT01-27-06
 * @owasp A04 AC-SEC-CNT01-27-08
 * Control (A03): A sort or filter name that is not on the list is refused [Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01)]
 * Control (A04): A request over the page size or the rate limit is limited with the standard error [Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: The allowed names and size of the lesson list query.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonListPolicy {

  /**
   * @story US-CNT01-002  @contract none (internal)  @subtask ST-CNT01-002-BE-07
   * In plain words: checks the sort name
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertSort(): void {
    // TODO: Call SortFilterWhitelist.assertSort with the names of API-CNT-05: position, title,
    //       updatedAt; any other name is refused (AC-SEC-CNT01-27-06).
  }

  /**
   * @story US-CNT01-002  @contract none (internal)  @subtask ST-CNT01-002-BE-07
   * In plain words: checks the filter names
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertFilter(): void {
    // TODO: Call SortFilterWhitelist.assertFilter with the names stage and status; any other name, and
    //       a status that is not draft, inReview or published, is refused (AC-SEC-CNT01-27-08).
  }

  /**
   * @story US-CNT01-002  @contract none (internal)  @subtask ST-CNT01-002-BE-07
   * In plain words: RequestLimitsPolicy.assertWithin(pageSize) refuses a page size above 100 with the standard error (limit).
   * @dependencies RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  assertPage(): void {
    // TODO: 1 RequestLimitsPolicy.assertWithin(pageSize) refuses a page size above 100 with the
    //       standard error (limit).
    // TODO: 2 assertSort and assertFilter call SortFilterWhitelist with the names of API-CNT-05 (sort:
    //       position, title, updatedAt; filter: stage, status) and refuse any other name (list of allowed
    //       names).
  }
}
