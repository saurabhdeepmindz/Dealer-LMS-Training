/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-list.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-001-BE-09
 * @story US-CNT02-001
 * @contract none (internal)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT02-001-BE-09 | US-CNT02-001 | none (internal) | criteria AC-SEC-CNT02-29-03, AC-SEC-CNT02-29-07
 * @class QuestionListPolicy
 * @owasp A03 AC-SEC-CNT02-29-03
 * @owasp A04 AC-SEC-CNT02-29-07
 * Control (A03): A sort or filter name not on the list is refused; search words are plain text [Reuse SortFilterWhitelist.assertSort, SearchTerm.toLikePattern (LLD-EPIC-PLT-01)]
 * Control (A04): A list request over the page size or the rate limit is limited with the standard error [Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: The allowed names and size of the question list query.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionListPolicy {

  /**
   * @story US-CNT02-001  @contract none (internal)  @subtask ST-CNT02-001-BE-09
   * In plain words: checks the sort name
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertSort(): void {
    // TODO: Call SortFilterWhitelist.assertSort with number, status, updatedAt; any other name is
    //       refused (AC-SEC-CNT02-29-03).
  }

  /**
   * @story US-CNT02-001  @contract none (internal)  @subtask ST-CNT02-001-BE-09
   * In plain words: SortFilterWhitelist checks the names: sort number, status, updatedAt; filter status, topic, picture, vehicleType, language, late (list of allowed names). RequestLimitsPolicy.assertWithin ...
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertFilter(): void {
    // TODO: SortFilterWhitelist checks the names: sort number, status, updatedAt; filter status,
    //       topic, picture, vehicleType, language, late (list of allowed names).
    //       RequestLimitsPolicy.assertWithin refuses a page size over 100 (limit). The filter
    //       language=hindiMissing is on the list (TBD-CNT02-03).
  }

  /**
   * @story US-CNT02-001  @contract none (internal)  @subtask ST-CNT02-001-BE-09
   * In plain words: checks the page size
   * @dependencies RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
   */
  assertPage(): void {
    // TODO: RequestLimitsPolicy.assertWithin refuses a page size above 100 with the standard error
    //       (AC-SEC-CNT02-29-07).
  }
}
