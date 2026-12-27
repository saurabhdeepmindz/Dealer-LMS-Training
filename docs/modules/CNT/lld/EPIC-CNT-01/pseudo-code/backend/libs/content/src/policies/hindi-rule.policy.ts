/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/hindi-rule.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-05
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-003-BE-05 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class HindiRulePolicy
 * In plain words: The Hindi-before-publish rule written once for every content type.
 * @dependencies ContentSettingsReaderPort.hindiRequiredBeforePublish (ST-CNT01-003-BE-06); HindiMissingException (ST-CNT01-003-BE-09); DefaultContentSettingsReader (ST-CNT01-003-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HindiRulePolicy {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-05
   * In plain words: refuses a publish when the Hindi text is missing
   * @dependencies ContentSettingsReaderPort.hindiRequiredBeforePublish (ST-CNT01-003-BE-06); HindiMissingException (ST-CNT01-003-BE-09); DefaultContentSettingsReader (ST-CNT01-003-BE-07)
   */
  assertReadyToPublish(): void {
    // TODO: 1 Ask ContentSettingsReaderPort.hindiRequiredBeforePublish for the tenant; when false,
    //       return.
    // TODO: 2 When true, check every required Hindi field of the item (lessons: title and text); the
    //       first missing one throws HindiMissingException that names the field (HTTP 422).
    // TODO: 3 The default setting stand-in is DefaultContentSettingsReader (TBD-CNT02-01).
  }
}
