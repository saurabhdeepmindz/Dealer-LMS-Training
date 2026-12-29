/**
 * @file    database.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-16
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: the consent history as ObjectionJS queries on Knex. Values go as bindings only.
 */
import type { Knex } from 'knex';
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { ConsentEvent } from '../../models/consent-event.model.js';
import type { ConsentEventRow } from '../../models/consent-event.model.js';
import type { ConsentOwner } from '../consent-record/contract.js';
import { ConsentEventRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'registration_id', 'choice', 'given', 'notice_version', 'language_shown', 'channel', 'changed_at'];

export class DatabaseConsentEventRepository extends ConsentEventRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async append(tenantId: string, rows: readonly ConsentEventRow[], within?: unknown): Promise<void> {
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('ConsentEvent: a row for another tenant is refused');
    const write = async (trx: Knex.Transaction): Promise<void> => {
      for (const r of rows) await ConsentEvent.query(trx).insert(Object.fromEntries(COLUMNS.map((c) => [c, (r as unknown as Record<string, unknown>)[c]])) as never);
    };
    if (within) return write(within as Knex.Transaction);
    await this.db.run(write);
  }

  override async findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentEventRow[]> {
    const column = 'customerId' in owner ? 'customer_id' : 'registration_id';
    const id = 'customerId' in owner ? owner.customerId : owner.registrationId;
    return this.db.run(async (trx) =>
      (await ConsentEvent.query(trx).select(COLUMNS).where('tenant_id', tenantId).where(column, id).orderBy('changed_at').orderBy('created_at').orderBy('choice')).map((row) => {
        const r = columnsOf(row);
        return { ...r, changed_at: new Date(r.changed_at as string | Date).toISOString() } as unknown as ConsentEventRow;
      }),
    );
  }
}
