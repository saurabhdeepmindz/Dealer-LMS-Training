/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/seeds/consent-notice.sample.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-15
 * @story US-CUS01-002
 * @contract TBD-CUS01-01
 * @slice 2  @action new  @kind seed
 */

/**
 * Class RTM: ST-CUS01-002-BE-15 | US-CUS01-002 | TBD-CUS01-01 | criteria none of its own (platform controls apply)
 * @class ConsentNoticeSeed
 * In plain words: Puts the sample consent wording in place until the tenant gives its own (TBD-CUS01-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentNoticeSeed {

  /**
   * @story US-CUS01-002  @contract TBD-CUS01-01  @subtask ST-CUS01-002-BE-15
   * In plain words: loads the sample consent notice in English and Hindi
   * @dependencies none
   */
  seed(): void {
    // TODO: 1 Insert one consent_notice row per language (en, hi) with version, summary, the three
    //       choices, the never-kept note and the full text.
    // TODO: 2 Sample wording only (suggested); the tenant's own wording is stored as data later, not
    //       in code.
  }
}
