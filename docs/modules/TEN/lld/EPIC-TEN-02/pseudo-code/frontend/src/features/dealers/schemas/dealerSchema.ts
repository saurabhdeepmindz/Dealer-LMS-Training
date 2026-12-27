/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/schemas/dealerSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-010-FE-07
 * @story US-TEN02-010
 * @contract none
 * @slice 10  @action new  @kind schema  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-35-dealers-and-qr-codes.html  (states: add-dealer, qr-code)
 */

/**
 * Class RTM: ST-TEN02-010-FE-07 | US-TEN02-010 | none | criteria none of its own (platform controls apply)
 * @class dealerSchema
 * In plain words: Checks the add-dealer form.
 * @dependencies CreateDealerDto (ST-TEN02-002-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class dealerSchema {

  /**
   * @story US-TEN02-010  @contract none  @subtask ST-TEN02-010-FE-07
   * In plain words: checks name, city, code, group
   * @dependencies CreateDealerDto (ST-TEN02-002-BE-05)
   */
  parse(): void {
    // TODO: 1 Name, city, code and group are plain text within the same length limits as
    //       CreateDealerDto; each wrong field gives its own message.
    // TODO: 2 The server checks again; its field errors are shown when they differ.
  }
}
