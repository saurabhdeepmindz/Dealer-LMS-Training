/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/answer-language-count.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-008-BE-03
 * @story US-CNT03-008
 * @contract none (internal)
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT03-008-BE-03 | US-CNT03-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class AnswerLanguageCountSource
 * In plain words: Counts the answers that miss one language (for the language counter of CNT-01).
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerLanguageCountSource {

  /**
   * @story US-CNT03-008  @contract none (internal)  @subtask ST-CNT03-008-BE-03
   * In plain words: counts answers with a missing language
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  countMissing(): void {
    // TODO: Count the approved or draft answers of the tenant whose English or Hindi text is empty;
    //       tenant from TenantContext.requireTenant.
  }
}
