/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/e2e/customer-sign-in.e2e.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-11
 * @story US-CUS01-005
 * @contract WF-02 to WF-04
 * @slice 5  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS01-005-BE-11 | US-CUS01-005 | WF-02 to WF-04 | criteria none of its own (platform controls apply)
 * @class CustomerSignInJourney
 * In plain words: End-to-end test of the sign-in on kiosk and phone (workflows WF-02 to WF-04).
 * @dependencies InMemoryTextMessage (ST-CUS01-011-BE-03); Customer (ST-CUS01-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSignInJourney {

  /**
   * @story US-CUS01-005  @contract WF-02 to WF-04  @subtask ST-CUS01-005-BE-11
   * In plain words: walks the whole sign-in
   * @dependencies InMemoryTextMessage (ST-CUS01-011-BE-03); Customer (ST-CUS01-003-BE-10)
   */
  walkThrough(): void {
    // TODO: 1 Entry with a dealer token, consent notice, register, request code (InMemoryTextMessage
    //       keeps the text), verify, session cookies set.
    // TODO: 2 Second device with the same number: same Customer ID and progress.
    // TODO: 3 Already-registered path, expired code, wrong code, locked after the limit; no case shows
    //       the correct code or the account state.
  }
}
