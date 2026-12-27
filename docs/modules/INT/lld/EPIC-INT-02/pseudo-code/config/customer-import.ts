/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/config/customer-import.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-04
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action SecurityConfig, RequestLimitsPolicy  @kind config
 */

/**
 * Class RTM: ST-INT02-008-BE-04 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerImportLimits
 * In plain words: The size limits of an import.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImportLimits {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-04
   * In plain words: return the largest file 5 MB, the most rows 50,000, the stored-file life 30 days, the start rate 3 imports per hour per tenant (suggested) (first three from the story, P-10).
   * @dependencies none
   */
  limits(): void {
    // TODO: Return the largest file 5 MB, the most rows 50,000, the stored-file life 30 days, the
    //       start rate 3 imports per hour per tenant (suggested) (first three from the story, P-10).
  }
}
