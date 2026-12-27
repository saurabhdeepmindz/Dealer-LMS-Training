/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/result.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-006-BE-03
 * @story US-CUS06-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-006-BE-03 | US-CUS06-006 | none | criteria AC-SEC-CUS-14-01, AC-SEC-CUS-15-02
 * @class ResultService
 * @owasp A01 AC-SEC-CUS-14-01
 * @owasp A01 AC-SEC-CUS-15-02
 * Control (A01): A result - when API-ASM-06 is called by a customer other than the owner of the attempt : it is refused and nothing is returned. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * Control (A01): A result of another customer's attempt - when it is requested : it is refused and nothing is returned. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform returns the result and the lessons to look at again. In short: QuizAttemptRepository.findOwned for a submitted attempt (control: another customer's attempt gives 404 and nothing is returned).
 * @dependencies QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAttemptLessonRepository.listForAttempt (ST-CUS06-007-BE-09); LessonTitleReaderPort.titles (ST-CUS06-005-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResultService {

  /**
   * @story US-CUS06-006  @contract none  @subtask ST-CUS06-006-BE-03
   * In plain words: QuizAttemptRepository.findOwned for a submitted attempt (control: another customer's attempt gives 404 and nothing is returned).
   * @dependencies QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAttemptLessonRepository.listForAttempt (ST-CUS06-007-BE-09); LessonTitleReaderPort.titles (ST-CUS06-005-BE-09)
   */
  read(): void {
    // TODO: 1 QuizAttemptRepository.findOwned for a submitted attempt (control: another customer's
    //       attempt gives 404 and nothing is returned).
    // TODO: 2 Read counts, pass mark and passed flag from the stored row.
    // TODO: 3 QuizAttemptLessonRepository.listForAttempt and LessonTitleReaderPort.titles in the
    //       customer's language (lesson id and title only, control).
    // TODO: 4 Certificate id and serial when issued (read through CertificateIssuerPort.currentFor,
    //       see slice 5 stand-in).
  }
}
