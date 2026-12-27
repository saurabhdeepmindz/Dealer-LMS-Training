/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/credit-status-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-08
 * @story US-RWD01-008
 * @contract TBD-RWD01-14 (TBD-Future)
 * @slice 8  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-008-BE-08 | US-RWD01-008 | TBD-RWD01-14 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreditStatusQueryDto
 * In plain words: Checks the status filter and page of the credit list.
 * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreditStatusQueryDto {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-14 (TBD-Future)  @subtask ST-RWD01-008-BE-08
   * In plain words: status: pending, done or failed (SortFilterWhitelist); any other word is refused 422.
   * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  rules(): void {
    // TODO: 1 status: pending, done or failed (SortFilterWhitelist); any other word is refused 422.
    // TODO: 2 page and pageSize: whole numbers, pageSize at most 50 (suggested).
  }
}
