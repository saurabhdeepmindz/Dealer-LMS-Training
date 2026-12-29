/**
 * @file    customer-dealer.service.ts
 * @module  Identity
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-22
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: answers which dealer a customer belongs to, over the customer table. The app gives it to the assessment
 * library as its CustomerDealerPort.
 */
import type { CustomerRepository } from '../repositories/customer/contract.js';

export class CustomerDealerLookup {
  constructor(private readonly customers: Pick<CustomerRepository, 'findById'>) {}

  async dealerOf(tenantId: string, customerId: string): Promise<string | undefined> {
    return (await this.customers.findById(tenantId, customerId))?.dealer_id;
  }
}
