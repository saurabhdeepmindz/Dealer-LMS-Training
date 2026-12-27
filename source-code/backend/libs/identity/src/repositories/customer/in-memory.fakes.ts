import { Customer } from '../../models/customer.model.js';
import type { CustomerRow } from '../../models/customer.model.js';
import { CustomerRepository } from './contract.js';

/** In-memory stand-in for the customer table (tests and the first run). The same rules as the table: one customer per tenant and hash, one per tenant and Customer ID. */
export class InMemoryCustomerRepository extends CustomerRepository {
  readonly rows: Customer[] = [];

  override async findByMobileHash(tenantId: string, mobileHash: string): Promise<Customer | undefined> {
    return this.rows.find((r) => r.tenant_id === tenantId && r.mobile_hash === mobileHash);
  }

  override async insert(tenantId: string, row: CustomerRow): Promise<Customer> {
    if (row.tenant_id !== tenantId) throw new Error('Customer: a row for another tenant is refused');
    const made = Customer.from(row);
    if (this.rows.some((r) => r.tenant_id === tenantId && (r.mobile_hash === made.mobile_hash || r.customer_code === made.customer_code || r.id === made.id))) {
      throw new Error('Customer: this number or Customer ID already exists');
    }
    this.rows.push(made);
    return made;
  }

  override async findById(tenantId: string, id: string): Promise<Customer | undefined> {
    return this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
  }

  override async setLanguage(tenantId: string, id: string, from: string, to: string): Promise<number> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
    if (!row || row.language !== from) return 0;
    row.language = to;
    return 1;
  }
}
