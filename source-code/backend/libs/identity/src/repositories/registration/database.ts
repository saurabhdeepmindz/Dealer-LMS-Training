/**
 * @file    database.ts
 * @story   DEF-PLT-002
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { Registration } from '../../models/registration.model.js';
import type { RegistrationRow } from '../../models/registration.model.js';
import { RegistrationRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'handle_hash', 'dealer_id', 'device_kind', 'language', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'customer_id', 'status', 'created_at'];
const toRegistration = (row: object): Registration => {
  const r = columnsOf(row);
  return Registration.from({ ...r, created_at: new Date(r.created_at as string | Date).toISOString() } as unknown as RegistrationRow);
};

/** The registration table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition. */
export class DatabaseRegistrationRepository extends RegistrationRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async insert(tenantId: string, row: RegistrationRow): Promise<Registration> {
    if (row.tenant_id !== tenantId) throw new Error('Registration: a row for another tenant is refused');
    const values = Object.fromEntries(COLUMNS.map((c) => [c, (row as unknown as Record<string, unknown>)[c]]));
    return this.db.run(async (trx) => toRegistration(await Registration.query(trx).insert(values as never).returning(COLUMNS)));
  }

  override async findByHandleHash(tenantId: string, handleHash: string): Promise<Registration | undefined> {
    return this.db.run(async (trx) => {
      const row = await Registration.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('handle_hash', handleHash).first();
      return row ? toRegistration(row) : undefined;
    });
  }

  override async findOpenByMobileHash(tenantId: string, mobileHash: string): Promise<Registration | undefined> {
    return this.db.run(async (trx) => {
      const row = await Registration.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('mobile_hash', mobileHash).whereNot('status', 'used').first();
      return row ? toRegistration(row) : undefined;
    });
  }

  override async markUsed(tenantId: string, id: string, customerId: string | null): Promise<number> {
    return this.db.run(async (trx) =>
      Registration.query(trx).patch({ status: 'used', customer_id: trx.raw('coalesce(?, customer_id)', [customerId]) } as never).where('tenant_id', tenantId).where('id', id).whereNot('status', 'used'),
    );
  }
}
