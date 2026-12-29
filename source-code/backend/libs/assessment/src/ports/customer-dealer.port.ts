/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/customer-dealer.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-22
 * @story US-CUS06-007
 * @contract none
 * @action new  @kind port
 * @fix DEF-PLT-013
 */

/**
 * @class CustomerDealerPort
 * In plain words: how the assessment asks which dealer a customer belongs to. The app gives it, over the customer table.
 */
export interface CustomerDealerPort {
  /** The dealer of the customer inside the tenant; undefined when the customer is not found. */
  dealerOf(tenantId: string, customerId: string): Promise<string | undefined>;
}
