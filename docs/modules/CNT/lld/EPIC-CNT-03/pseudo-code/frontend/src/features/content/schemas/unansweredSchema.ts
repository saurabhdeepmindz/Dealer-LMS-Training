/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/schemas/unansweredSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-011-FE-10
 * @story US-CNT03-011
 * @contract none (internal)
 * @slice 11  @action new  @kind schema  (phase 2)
 * @hf HF-CNT-32-unanswered-and-language-model-answers-re.html  (states: main, nothing-waiting, hindi-answer-missing, filter-returns-nothing)
 */

/**
 * Class RTM: ST-CNT03-011-FE-10 | US-CNT03-011 | none (internal) | criteria none of its own (platform controls apply)
 * @class UnansweredSchema
 * In plain words: Checks the resolve form before it is sent (CNT-32).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredSchema {

  /**
   * @story US-CNT03-011  @contract none (internal)  @subtask ST-CNT03-011-FE-10
   * In plain words: checks the resolve form
   * @dependencies none
   */
  parse(): void {
    // TODO: Accept addAsAnswer with text and topic, or notRelevant; refuse anything else with a field
    //       error; the server checks again.
  }
}
