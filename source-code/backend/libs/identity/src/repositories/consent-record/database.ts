/**
 * @file    database.ts
 * @story   DEF-PLT-002
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { ConsentRecord } from '../../models/consent-record.model.js';
import type { ConsentChoiceKey, ConsentRecordRow } from '../../models/consent-record.model.js';
import { ConsentRecordRepository } from './contract.js';
import type { ConsentOwner } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'registration_id', 'choice', 'given', 'notice_version', 'language_shown', 'changed_at'];
const toRecord = (row: object): ConsentRecord => {
  const r = columnsOf(row);
  return ConsentRecord.from({ ...r, changed_at: new Date(r.changed_at as string | Date).toISOString() } as unknown as ConsentRecordRow);
};

export class DatabaseConsentRecordRepository extends ConsentRecordRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async insertChoices(tenantId: string, rows: readonly ConsentRecordRow[]): Promise<ConsentRecord[]> {
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('ConsentRecord: a row for another tenant is refused');
    return this.db.run(async (trx) => {
      const out: ConsentRecord[] = [];
      for (const r of rows) {
        const values = Object.fromEntries(COLUMNS.map((c) => [c, (r as unknown as Record<string, unknown>)[c]]));
        out.push(toRecord(await ConsentRecord.query(trx).insert(values as never).returning(COLUMNS)));
      }
      return out;
    });
  }

  override async findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentRecord[]> {
    const column = 'customerId' in owner ? 'customer_id' : 'registration_id';
    const id = 'customerId' in owner ? owner.customerId : owner.registrationId;
    return this.db.run(async (trx) =>
      (await ConsentRecord.query(trx).select(COLUMNS).where('tenant_id', tenantId).where(column, id).orderByRaw("CASE choice WHEN 'learning-record' THEN 1 WHEN 'messages' THEN 2 ELSE 3 END")).map(toRecord),
    );
  }

  override async switchOff(tenantId: string, customerId: string, choice: ConsentChoiceKey, changedAt: string): Promise<number> {
    return this.db.run(async (trx) =>
      ConsentRecord.query(trx).patch({ given: false, changed_at: changedAt } as never)
        .where('tenant_id', tenantId).where('customer_id', customerId).where('choice', choice).where('given', true).whereNot('choice', 'learning-record'),
    );
  }

  override async attachToCustomer(tenantId: string, registrationId: string, customerId: string): Promise<number> {
    return this.db.run(async (trx) => ConsentRecord.query(trx).patch({ customer_id: customerId, registration_id: null } as never).where('tenant_id', tenantId).where('registration_id', registrationId));
  }
}
