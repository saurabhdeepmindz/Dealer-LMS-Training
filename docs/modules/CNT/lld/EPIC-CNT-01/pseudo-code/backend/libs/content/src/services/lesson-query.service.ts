/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-query.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-002-BE-06
 * @story US-CNT01-002
 * @contract none (internal)
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-002-BE-06 | US-CNT01-002 | none (internal) | criteria AC-SEC-CNT01-27-05, AC-SEC-CNT01-27-06
 * @class LessonQuery
 * In plain words: Does one job of the story: platform lists and opens the lessons of a tenant (phase 1). In short: wrap the search text with SearchTerm.toLikePattern (stored and searched as plain text).
 * @dependencies SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); LessonRepository.listPage (ST-CNT01-002-BE-04); LessonRepository.findForTenant (ST-CNT01-002-BE-04); LessonVersionRepository.listFor (ST-CNT01-002-BE-05); ContentNotFoundException (ST-CNT01-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonQuery {

  /**
   * @story US-CNT01-002  @contract none (internal)  @subtask ST-CNT01-002-BE-06
   * In plain words: wrap the search text with SearchTerm.toLikePattern (stored and searched as plain text).
   * @dependencies SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); LessonRepository.listPage (ST-CNT01-002-BE-04)
   */
  list(): void {
    // TODO: 1 Wrap the search text with SearchTerm.toLikePattern (stored and searched as plain text).
    // TODO: 2 LessonRepository.listPage builds one query with bound values and the tenant condition
    //       (no built query).
    // TODO: 3 Return one page, the next cursor and the total.
  }

  /**
   * @story US-CNT01-002  @contract none (internal)  @subtask ST-CNT01-002-BE-06
   * In plain words: LessonRepository.findForTenant with the lesson id; a lesson of another tenant gives ContentNotFoundException (no data of another tenant).
   * @dependencies LessonRepository.findForTenant (ST-CNT01-002-BE-04); LessonVersionRepository.listFor (ST-CNT01-002-BE-05); ContentNotFoundException (ST-CNT01-001-BE-07)
   */
  open(): void {
    // TODO: 1 LessonRepository.findForTenant with the lesson id; a lesson of another tenant gives
    //       ContentNotFoundException (no data of another tenant).
    // TODO: 2 LessonVersionRepository.listFor for the version list (version, saved at, saved by,
    //       status).
    // TODO: 3 Return both languages, picture and versions.
  }
}
