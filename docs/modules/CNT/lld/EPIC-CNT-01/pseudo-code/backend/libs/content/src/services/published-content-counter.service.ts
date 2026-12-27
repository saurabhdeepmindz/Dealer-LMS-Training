/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/published-content-counter.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-007-BE-04
 * @story US-CNT01-007
 * @contract none (internal)
 * @slice 7  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-007-BE-04 | US-CNT01-007 | none (internal) | criteria none of its own (platform controls apply)
 * @class PublishedContentCounter
 * In plain words: Counts published content missing in a language.
 * @dependencies LanguageCountSource (ST-CNT01-007-BE-03); LanguageCountSource.countMissing (ST-CNT01-007-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishedContentCounter {

  /**
   * @story US-CNT01-007  @contract none (internal)  @subtask ST-CNT01-007-BE-04
   * In plain words: adds one count source
   * @dependencies LanguageCountSource (ST-CNT01-007-BE-03)
   */
  register(): void {
    // TODO: Keep the LanguageCountSource in a list by its kind; a second source of the same kind
    //       replaces the first.
  }

  /**
   * @story US-CNT01-007  @contract none (internal)  @subtask ST-CNT01-007-BE-04
   * In plain words: for each registered LanguageCountSource count the items that are published in one language and have no text in the other; return counts per kind and language. Tenant from TenantContext, ...
   * @dependencies LanguageCountSource.countMissing (ST-CNT01-007-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  missingByLanguage(): void {
    // TODO: For each registered LanguageCountSource count the items that are published in one language
    //       and have no text in the other; return counts per kind and language. Tenant from TenantContext,
    //       never from a parameter.
  }
}
