/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-05
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-005-BE-05 | US-CUS06-005 | none | criteria AC-SEC-CUS-15-03
 * @class LessonRevisitBuilder
 * @owasp A01 AC-SEC-CUS-15-03
 * Control (A01): The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. [New]
 * In plain words: Does one job of the story: platform scores the attempt once on the server and issues the certificate on a pass. In short: control Group the wrong and skipped questions by lesson id and count them; keep lesson ids and counts only, never the right answers.
 * @dependencies QuestionReaderPort.byVersions (ST-CUS06-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonRevisitBuilder {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-05
   * In plain words: control Group the wrong and skipped questions by lesson id and count them; keep lesson ids and counts only, never the right answers.
   * @dependencies QuestionReaderPort.byVersions (ST-CUS06-005-BE-06)
   */
  build(): void {
    // TODO: control Group the wrong and skipped questions by lesson id and count them; keep lesson ids
    //       and counts only, never the right answers.
  }
}
