/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/types/auth.types.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-07
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */
// Changed on 28 Dec 2026 (DEF-CUS-007): The entry answer (API-AUTH-09) says when the device is a kiosk. EntryResolver returns kiosk: true when the dealer token carries a kiosk id (the rule of slice 1, step 5); EntryTransformer adds device: "kiosk"; the field is absent on any other device. The front end draws the dealer box on the welcome screen only for a kiosk. The registration, consent and code screens keep their dealer line.

/**
 * Class RTM: ST-CUS01-007-FE-07 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AuthTypes
 * In plain words: A small shared helper of the front end.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AuthTypes {
  // TODO: Types of the entry answer, registration answer, code request answer, session answer and the
  //       state names (resolved, dealer-inactive, CODE_WRONG, CODE_EXPIRED, CODE_LOCKED).
}
