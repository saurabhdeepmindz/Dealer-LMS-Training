/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/schemas/lessonSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-009-FE-13
 * @story US-CNT01-009
 * @contract none (internal)
 * @slice 9  @action new  @kind schema
 * @hf HF-CNT-28-lesson-editor-text-image-english-and-hin.html  (states: main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning)
 */

/**
 * Class RTM: ST-CNT01-009-FE-13 | US-CNT01-009 | none (internal) | criteria none of its own (platform controls apply)
 * @class LessonSchema
 * In plain words: Checks the lesson form before the call (mirror of the server rules).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonSchema {

  /**
   * @story US-CNT01-009  @contract none (internal)  @subtask ST-CNT01-009-FE-13
   * In plain words: checks the lesson form
   * @dependencies none
   */
  parse(): void {
    // TODO: Title 1 to 60 characters, text 20 to 5000 characters, a stage chosen, a known status;
    //       return the field messages; the server checks again.
  }
}
