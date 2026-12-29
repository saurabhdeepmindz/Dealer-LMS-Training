/**
 * @file    tenant-database.service.ts
 * @module  Database
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/tenant-database.service.ts
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: the one place a repository gets its transaction. It joins the transaction that is open; otherwise it
 * opens a short one and binds the tenant of the context. With no tenant in context it raises: a query without a tenant
 * would return nothing and look like "not found". Database errors go up unchanged.
 */
import type { Knex } from 'knex';
import { currentTransaction, type TenantBinder } from './transaction-helper.service.js';

/**
 * The columns a query gave. A model object also carries the fields its class declares and no statement set (such as the
 * unit column of a table that has none); the row checks of the models refuse a column their table does not have.
 */
export const columnsOf = (row: object): Record<string, unknown> => Object.fromEntries(Object.entries(row).filter(([, value]) => value !== undefined));

export class TenantDatabase {
  constructor(
    private readonly database: Knex,
    private readonly rls: TenantBinder,
  ) {}

  async run<T>(work: (trx: Knex.Transaction) => Promise<T>): Promise<T> {
    const joined = currentTransaction();
    if (joined) return work(joined as unknown as Knex.Transaction);
    return this.database.transaction(async (trx) => {
      await this.rls.bind(trx);
      return work(trx);
    });
  }
}
