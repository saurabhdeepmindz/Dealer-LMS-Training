/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/tests/ux/session-ended.ux.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-009-FE-05
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind test
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */

/**
 * Class RTM: ST-CUS02-009-FE-05 | US-CUS02-009 | none | criteria AC-SEC-CUS-22-03
 * @class SessionEndedUxCheck
 * @owasp A09 AC-SEC-CUS-22-03
 * Control (A09): The log of the session-ended screen test has no mobile number or name in the clear [Reuse LogMasker.mask (LLD-EPIC-PLT-01)]
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionEndedUxCheck {

  /**
   * @story US-CUS02-009  @contract none  @subtask ST-CUS02-009-FE-05
   * In plain words: UX test: end the session, press Back, assert no earlier screen or detail; scan the test-run log for a mobile number or a name in the clear.
   * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  scanLogs(): void {
    // TODO: UX test: end the session, press Back, assert no earlier screen or detail; scan the
    //       test-run log for a mobile number or a name in the clear.
  }

  /**
   * @story US-CUS02-009  @contract none  @subtask ST-CUS02-009-FE-05
   * In plain words: checks the Back button after the session ended
   * @dependencies none
   */
  checkBackButton(): void {
    // TODO: End the session, press Back; assert no earlier screen, name or number is shown and the
    //       entry is offered.
  }
}
