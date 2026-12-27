import type { SqlRunner } from '@libs/database';
import { Customer } from '../../models/customer.model.js';
import type { CustomerRow } from '../../models/customer.model.js';
import { CustomerRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_code, dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at';
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();
const toCustomer = (r: Record<string, unknown>): Customer => Customer.from({ ...r, created_at: iso(r.created_at) } as unknown as CustomerRow);

/** The customer table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseCustomerRepository extends CustomerRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async findByMobileHash(tenantId: string, mobileHash: string): Promise<Customer | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM customer WHERE tenant_id = $1 AND mobile_hash = $2`, [tenantId, mobileHash]);
    return res.rows[0] ? toCustomer(res.rows[0]) : undefined;
  }

  override async insert(tenantId: string, row: CustomerRow): Promise<Customer> {
    if (row.tenant_id !== tenantId) throw new Error('Customer: a row for another tenant is refused');
    const res = await this.db.query<Record<string, unknown>>(
      `INSERT INTO customer (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
      [row.id, tenantId, row.customer_code, row.dealer_id, row.name_encrypted, row.mobile_encrypted, row.mobile_hash, row.language, row.created_at],
    );
    return toCustomer(res.rows[0] as Record<string, unknown>);
  }

  override async findById(tenantId: string, id: string): Promise<Customer | undefined> {
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM customer WHERE tenant_id = $1 AND id = $2`, [tenantId, id]);
    return res.rows[0] ? toCustomer(res.rows[0]) : undefined;
  }

  override async setLanguage(tenantId: string, id: string, from: string, to: string): Promise<number> {
    const res = await this.db.query('UPDATE customer SET language = $4 WHERE tenant_id = $1 AND id = $2 AND language = $3', [tenantId, id, from, to]);
    return res.rowCount ?? 0;
  }
}
