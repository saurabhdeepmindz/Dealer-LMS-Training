/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/programme-settings.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-003-BE-11
 * @story US-TEN01-003
 * @contract API-SET-03, API-SET-04
 * @slice 3  @action new  @kind transformer  @phase 1
 */

/**
 * Class RTM: ST-TEN01-003-BE-11 | US-TEN01-003 | API-SET-03, API-SET-04 | criteria none of its own (platform controls apply)
 * @class ProgrammeSettingsTransformer
 * In plain words: Builds the answer of API-SET-03, API-SET-04 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeSettingsTransformer {

  /**
   * @story US-TEN01-003  @contract API-SET-03, API-SET-04  @subtask ST-TEN01-003-BE-11
   * In plain words: return only what the contract answers: 200 {data:{passMark, quizLength, showRightAnswer, idleSeconds, noticeSeconds, languages:{en, hi}, modules:[{key, on}], unlockOrder, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toSettings(): void {
    // TODO: Return only what the contract answers: 200 {data:{passMark, quizLength, showRightAnswer,
    //       idleSeconds, noticeSeconds, languages:{en, hi}, modules:[{key, on}], unlockOrder,
    //       certificateEnabled, quizTypes:[{type, on, count}], suggestedShown, voiceSeconds,
    //       limits:{typedChars, spokenSeconds, outsideInRow, rudeBeforeReset}, version, savedAt}} (suggested
    //       shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
