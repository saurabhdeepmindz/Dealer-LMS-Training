/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/customer-dealer.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-22
 * @story US-CUS06-007
 * @contract none
 * @action new  @kind port
 */

/**
 * @class CustomerDealerPort
 * In plain words: How the assessment asks which dealer a customer belongs to.
 */
export class CustomerDealerPort {
  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-22
   * In plain words: return the dealer id of the customer inside the tenant.
   */
  dealerOf(): void {
    // TODO: Implemented over the customer table (libs/identity).
  }
}
