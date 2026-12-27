/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/apps/control-panel/src/commands/answer-audit.command.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-009-BE-06
 * @story US-CUS05-009
 * @contract none
 * @slice 9  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-009-BE-06 | US-CUS05-009 | none | criteria none of its own (platform controls apply)
 * @class AnswerAuditCommand
 * In plain words: The command of the control panel that starts the audit of the answers before launch.
 * @dependencies AnswerAuditSample.draw (ST-CUS05-009-BE-04); AnswerAuditSample.close (ST-CUS05-009-BE-04); AuditNotPassedException (ST-CUS05-009-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerAuditCommand {

  /**
   * @story US-CUS05-009  @contract none  @subtask ST-CUS05-009-BE-06
   * In plain words: starts and closes the audit
   * @dependencies AnswerAuditSample.draw (ST-CUS05-009-BE-04); AnswerAuditSample.close (ST-CUS05-009-BE-04); AuditNotPassedException (ST-CUS05-009-BE-05)
   */
  run(): void {
    // TODO: 1 Call AnswerAuditSample.draw for the agreed number of answers, wait for the marks, then
    //       AnswerAuditSample.close; print the share of correct answers and the number of unsafe ones only.
    // TODO: 2 A failed audit prints that the launch waits (AuditNotPassedException); no question text
    //       is printed.
  }
}
