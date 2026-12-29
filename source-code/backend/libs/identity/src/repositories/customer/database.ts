/**
 * @file    database.ts
 * @story   DEF-PLT-002
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { Customer } from '../../models/customer.model.js';
import type { CustomerRow } from '../../models/customer.model.js';
import { CustomerRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_code', 'dealer_id', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'language', 'created_at'];
const toCustomer = (row: object): Customer => {
  const r = columnsOf(row);
  return Customer.from({ ...r, created_at: new Date(r.created_at as string | Date).toISOString() } as unknown as CustomerRow);
};

/** The customer table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseCustomerRepository extends CustomerRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async findByMobileHash(tenantId: string, mobileHash: string): Promise<Customer | undefined> {
    return this.db.run(async (trx) => {
      const row = await Customer.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('mobile_hash', mobileHash).first();
      return row ? toCustomer(row) : undefined;
    });
  }

  override async insert(tenantId: string, row: CustomerRow): Promise<Customer> {
    if (row.tenant_id !== tenantId) throw new Error('Customer: a row for another tenant is refused');
    const values = Object.fromEntries(COLUMNS.map((c) => [c, (row as unknown as Record<string, unknown>)[c]]));
    // A savepoint: CustomerProvisioner reads the winning customer in the same transaction after a refusal.
    return this.db.run((trx) => trx.transaction(async (step) => toCustomer(await Customer.query(step).insert(values as never).returning(COLUMNS))));
  }

  override async findById(tenantId: string, id: string): Promise<Customer | undefined> {
    return this.db.run(async (trx) => {
      const row = await Customer.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('id', id).first();
      return row ? toCustomer(row) : undefined;
    });
  }

  override async setLanguage(tenantId: string, id: string, from: string, to: string): Promise<number> {
    return this.db.run(async (trx) => Customer.query(trx).patch({ language: to } as never).where('tenant_id', tenantId).where('id', id).where('language', from));
  }
}
