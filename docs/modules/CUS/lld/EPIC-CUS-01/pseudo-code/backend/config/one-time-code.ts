/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/one-time-code.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-11
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind config
 */

/**
 * Class RTM: ST-CUS01-004-BE-11 | US-CUS01-004 | API-AUTH-02 | criteria AC-SEC-CUS-01-X-02
 * @class OneTimeCodeConfig
 * @owasp A05 AC-SEC-CUS-01-X-02
 * Control (A05): Code life, tries, wait and requests per hour come from typed central configuration [New (epic-specific; follows the SecurityConfig pattern)]
 * In plain words: The typed settings of the one-time code, read from one place (suggested values, point P-5).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OneTimeCodeConfig {
  // TODO: values: code length 6, life 5 minutes, tries 5, resend wait 30 seconds, requests per hour 5
  //       (suggested; confirm with the tenant).
  // TODO: Read from environment settings with these as defaults; validate at start-up; the numbers are
  //       never written in a service.
}
