/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/e2e/session-end.e2e.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-002-BE-02
 * @story US-CUS02-002
 * @contract WF-20, WF-21, WF-22
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS02-002-BE-02 | US-CUS02-002 | WF-20, WF-21, WF-22 | criteria AC-SEC-CUS-22-03
 * @class SessionEndJourney
 * @owasp A09 AC-SEC-CUS-22-03
 * Control (A09): The log of the end-of-session test run has no mobile number or name in the clear [Reuse LogMasker.mask (LLD-EPIC-PLT-01)]
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionEndJourney {

  /**
   * @story US-CUS02-002  @contract WF-20, WF-21, WF-22  @subtask ST-CUS02-002-BE-02
   * In plain words: walks the session-end journey from the menu to Session ended
   * @dependencies Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05)
   */
  walkThrough(): void {
    // TODO: 1 Sign in a test customer, open the menu, choose Exit session and confirm.
    // TODO: 2 Assert the progress is saved, the session is ended and revoked, and Session ended is
    //       shown.
    // TODO: 3 Press Back: assert no earlier screen or detail is shown (WF-20, WF-21, WF-22).
  }

  /**
   * @story US-CUS02-002  @contract WF-20, WF-21, WF-22  @subtask ST-CUS02-002-BE-02
   * In plain words: run the exit, notice and counter journeys, then scan the test-run log: no mobile number or name in the clear.
   * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  scanLogs(): void {
    // TODO: Run the exit, notice and counter journeys, then scan the test-run log: no mobile number or
    //       name in the clear.
  }
}
