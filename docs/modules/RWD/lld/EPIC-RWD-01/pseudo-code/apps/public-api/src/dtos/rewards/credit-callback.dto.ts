/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/public-api/src/dtos/rewards/credit-callback.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-08
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-010-BE-08 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreditCallbackDto
 * In plain words: Checks the fields of the signed callback of the loyalty programme.
 * @dependencies SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreditCallbackDto {

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-08
   * In plain words: key: the credit key (text, fixed length); status: applied or failed; timestamp: a time not older than 5 minutes (suggested window).
   * @dependencies SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03)
   */
  rules(): void {
    // TODO: 1 key: the credit key (text, fixed length); status: applied or failed; timestamp: a time
    //       not older than 5 minutes (suggested window).
    // TODO: 2 The signature is read from the header by SignatureGuard, not from the body; unknown
    //       fields are refused.
  }
}
