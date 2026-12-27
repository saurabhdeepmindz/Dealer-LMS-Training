/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/config/assessment.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-16
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind config
 */

/**
 * Class RTM: ST-CUS06-007-BE-16 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class AssessmentConfig
 * In plain words: Holds the platform defaults of the quiz; the tenant's own values win.
 * @dependencies AssessmentSettingsReader (ST-CUS06-007-BE-13)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentConfig {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-16
   * In plain words: lists the default quiz values
   * @dependencies AssessmentSettingsReader (ST-CUS06-007-BE-13)
   */
  defaults(): void {
    // TODO: 1 questionCount 10, passMarkPct 70 (7 of 10), no timer, triesLimit none (unlimited
    //       retakes, K-D21), showRightAnswer off, keepUnsubmittedDays 7 (suggested, P-9); all marked (to
    //       confirm).
    // TODO: 2 AssessmentSettingsReader uses these only when the tenant has set no value; nothing here
    //       is read by a screen.
  }
}
