/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/common/src/services/free-text-masker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-006-BE-04
 * @story US-CUS05-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-006-BE-04 | US-CUS05-006 | none | criteria AC-SEC-CUS-05-X-05
 * @class FreeTextMasker
 * In plain words: Removes numbers and names from free text before it is stored or logged.
 * @dependencies MaskingFailedException (ST-CUS05-006-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FreeTextMasker {

  /**
   * @story US-CUS05-006  @contract none  @subtask ST-CUS05-006-BE-04
   * In plain words: masks a free text
   * @dependencies MaskingFailedException (ST-CUS05-006-BE-07)
   */
  mask(): void {
    // TODO: 1 Remove mobile numbers, other long digit runs and names found in the text; replace each
    //       with a fixed mark.
    // TODO: 2 When masking cannot be done throw MaskingFailedException; the caller stores nothing.
    // TODO: 3 Return the masked text; the original is never returned or logged.
  }
}
