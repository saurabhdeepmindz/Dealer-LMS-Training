/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/dtos/settings/programme-settings.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-003-BE-09
 * @story US-TEN01-003
 * @contract API-SET-04
 * @slice 3  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN01-003-BE-09 | US-TEN01-003 | API-SET-04 | criteria AC-SEC-TEN01-34-03
 * @class ProgrammeSettingsDto
 * In plain words: Names and checks the fields of API-SET-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeSettingsDto {

  /**
   * @story US-TEN01-003  @contract API-SET-04  @subtask ST-TEN01-003-BE-09
   * In plain words: the fields of API-SET-04 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-SET-04 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field version : string : required yes : The version the page read; a save with an older
    //       version is refused as a conflict (the contract has no field for it yet)
    // TODO: field passMark : integer 1 to 10 : required yes : Skipping counts as not correct
    // TODO: field quizLength : integer, default 10 : required no : Saved only if the chosen question
    //       types hold at least that many questions (open point P-2)
    // TODO: field showRightAnswer : boolean, default off : required no : -
    // TODO: field idleSeconds, noticeSeconds : integers, default 90 and 20 : required yes : The HF
    //       page asks for 30 to 600 and a notice shorter than the idle time; the epic says whole number
    //       above 0 (see the gap list)
    // TODO: field languages : {en, hi} : required yes : At least one on; a language is on only when
    //       its lessons and questions are translated and approved
    // TODO: field modules : [{key, on}] (nine modules) : required no : Not drawn on a page (open point
    //       P-7)
    // TODO: field unlockOrder : in-sequence | all-open : required yes : Default in-sequence
    // TODO: field certificateEnabled : boolean : required yes : Off: no new certificate from the next
    //       session
    // TODO: field quizTypes : [{type, on}] : required yes : The chosen types must hold at least the
    //       quiz length
    // TODO: field suggestedShown : integer 3 to 8 : required yes : -
    // TODO: field voiceSeconds : integer 30 to 1800, default 300 : required yes : -
    // TODO: field limits : {typedChars 300, spokenSeconds 30, outsideInRow 2, rudeBeforeReset 3} :
    //       required yes : Whole numbers above zero
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
