/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/notice-text-cleaner.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-07
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-002-BE-07 | US-CUS01-002 | API-AUTH-08 | criteria AC-SEC-CUS-03-06
 * @class NoticeTextCleaner
 * @owasp A03 AC-SEC-CUS-03-06
 * Control (A03): Tenant consent text with markup or script is returned as plain text [New (epic-specific; server side of the platform text rule)]
 * In plain words: Makes tenant-written notice text safe: markup and script become plain text before the API returns it.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NoticeTextCleaner {

  /**
   * @story US-CUS01-002  @contract API-AUTH-08  @subtask ST-CUS01-002-BE-07
   * In plain words: turns markup and script in tenant text into plain text
   * @dependencies none
   */
  clean(): void {
    // TODO: 1 Take one text field; remove or escape every tag, script and event attribute so that only
    //       plain text is left.
    // TODO: 2 Keep line breaks that belong to the text; remove control characters.
    // TODO: 3 Return the cleaned text; never return the original string.
  }
}
