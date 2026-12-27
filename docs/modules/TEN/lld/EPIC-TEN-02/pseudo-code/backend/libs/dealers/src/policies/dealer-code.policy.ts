/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-code.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-01
 * @story US-TEN02-002
 * @contract none
 * @slice 2  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-01 | US-TEN02-002 | none | criteria none of its own (platform controls apply)
 * @class DealerCodePolicy
 * In plain words: Rules for the dealer code (API-NET-02).
 * @dependencies DealerCommandService.update (ST-TEN02-002-BE-04); DealerRepository.findByCode (ST-TEN02-001-BE-04); DealerCodeTakenException (ST-TEN02-002-BE-02); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCodePolicy {

  /**
   * @story US-TEN02-002  @contract none  @subtask ST-TEN02-002-BE-01
   * In plain words: checks the shape of the code
   * @dependencies DealerCommandService.update (ST-TEN02-002-BE-04)
   */
  assertFormat(): void {
    // TODO: 1 Accept plain letters, digits and dashes within the length limit (limits in point P-4 of
    //       the LLD, suggested); refuse markup and spaces with a field error.
    // TODO: 2 The code is never edited after the dealer is created (DealerCommandService.update).
  }

  /**
   * @story US-TEN02-002  @contract none  @subtask ST-TEN02-002-BE-01
   * In plain words: checks that the code is new in the tenant
   * @dependencies DealerRepository.findByCode (ST-TEN02-001-BE-04); DealerCodeTakenException (ST-TEN02-002-BE-02); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
   */
  assertUnique(): void {
    // TODO: 1 Call DealerRepository.findByCode inside the same transaction as the insert; when a
    //       dealer of the same tenant has the code, throw DealerCodeTakenException (409 DEALER_CODE_TAKEN).
    // TODO: 2 The tenant filter comes from BaseModel.forTenant; a code of another tenant is not
    //       visible and does not clash.
  }
}
