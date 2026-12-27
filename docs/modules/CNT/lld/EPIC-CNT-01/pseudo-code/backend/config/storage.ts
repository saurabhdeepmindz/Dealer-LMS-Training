/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/config/storage.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-14
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind config
 */

/**
 * Class RTM: ST-CNT01-005-BE-14 | US-CNT01-005 | none (internal) | criteria AC-SEC-CNT01-28-05
 * @class StorageConfig
 * In plain words: Typed storage settings read from one place (B12, B17).
 * @dependencies FilePurposePolicy.rulesFor (ST-CNT01-005-BE-04); FileAddressService (ST-CNT01-005-BE-02); FilePurposePolicy (ST-CNT01-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StorageConfig {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-14
   * In plain words: lists each file purpose with its allowed kinds and size limit
   * @dependencies FilePurposePolicy.rulesFor (ST-CNT01-005-BE-04)
   */
  purposes(): void {
    // TODO: 1 One entry per purpose: lesson picture, question picture, vehicle picture, assistant
    //       picture, spreadsheet, picture zip, answer video; each with allowed kinds and the largest size
    //       (values (suggested), to confirm).
    // TODO: 2 FilePurposePolicy.rulesFor reads this list; no number is written anywhere else
    //       (AC-SEC-CNT01-28-05).
  }

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-14
   * In plain words: lists how long each kind of file address lives
   * @dependencies FileAddressService (ST-CNT01-005-BE-02)
   */
  addressLifetimes(): void {
    // TODO: 1 Seconds for a staff address, a customer chat address, a tenant file address and an
    //       upload address; short by default (values (suggested), to confirm).
    // TODO: 2 FileAddressService and the adapters read these; nothing else sets a lifetime.
  }

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-14
   * In plain words: holds the longest answer video
   * @dependencies FilePurposePolicy (ST-CNT01-005-BE-04)
   */
  videoLength(): void {
    // TODO: One value for the longest answer video, used by FilePurposePolicy for the answer video
    //       purpose (value (suggested), to confirm).
  }
}
