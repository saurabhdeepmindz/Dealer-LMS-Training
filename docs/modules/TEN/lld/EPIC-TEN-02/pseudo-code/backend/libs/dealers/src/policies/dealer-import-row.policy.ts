/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-import-row.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-005-BE-06
 * @story US-TEN02-005
 * @contract none
 * @slice 5  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN02-005-BE-06 | US-TEN02-005 | none | criteria none of its own (platform controls apply)
 * @class DealerImportRowPolicy
 * In plain words: Checks one row of the dealer sheet (API-NET-07).
 * @dependencies DealerCodePolicy (ST-TEN02-002-BE-01); DealerGroupPolicy (ST-TEN02-001-BE-08); DealerImportRowReader (ST-TEN02-005-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerImportRowPolicy {

  /**
   * @story US-TEN02-005  @contract none  @subtask ST-TEN02-005-BE-06
   * In plain words: checks one row
   * @dependencies DealerCodePolicy (ST-TEN02-002-BE-01); DealerGroupPolicy (ST-TEN02-001-BE-08); DealerImportRowReader (ST-TEN02-005-BE-05)
   */
  check(): void {
    // TODO: 1 Apply the add rules of DealerCodePolicy (format, unique in the tenant and unique in the
    //       sheet) and DealerGroupPolicy to the row.
    // TODO: 2 A row that fails is refused with its row number and a reason; the reasons go to the
    //       report, not to the log.
    // TODO: 3 A row marked by DealerImportRowReader as starting with = + - or @ is refused
    //       (AC-SEC-TEN02-35-09).
  }
}
