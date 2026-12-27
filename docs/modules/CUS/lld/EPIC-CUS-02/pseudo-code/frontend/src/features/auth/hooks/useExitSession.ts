/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useExitSession.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-007-FE-05
 * @story US-CUS02-007
 * @contract API-AUTH-05
 * @slice 7  @action new  @kind hook
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */

/**
 * Class RTM: ST-CUS02-007-FE-05 | US-CUS02-007 | API-AUTH-05 | criteria AC-SEC-CUS-20-03
 * @class useExitSession
 * @owasp A04 AC-SEC-CUS-20-03
 * Control (A04): A double tap on Exit session sends one end call [New (front end: button disabled, one key per action)]
 * In plain words: Loads or sends data for the screen and hands the result to the component. Others use it: Exit from the menu, the notice or the counter: save, end, clear, show Session ended.
 * @dependencies OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useExitSession(): unknown {

  /**
   * @story US-CUS02-007  @contract API-AUTH-05  @subtask ST-CUS02-007-FE-05
   * In plain words: saves, ends and clears, then shows Session ended
   * @dependencies OfflineAnswerQueue.flush (ST-CUS02-011-FE-01); SessionApi.end (ST-CUS02-007-FE-06); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05)
   */
  function exit(): void {
    // TODO: 1 Flush the offline queue (OfflineAnswerQueue.flush) so that the progress is saved first.
    // TODO: 2 Call SessionApi.end (API-AUTH-05); DeviceDataCleaner.clear removes the personal details
    //       from the device.
    // TODO: 3 Open Session ended; on a failed call clear the screen and retry when the connection
    //       returns.
  }
}
