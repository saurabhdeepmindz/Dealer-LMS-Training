/**
 * @file    knex-transaction-runner.service.ts
 * @module  Database
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/knex-transaction-runner.service.ts
 * @fix     DEF-PLT-002
 *
 * In plain words: what TransactionHelper uses to open a real transaction. Its handle runs a statement in both ways the
 * platform uses: knex (`raw`, ? bindings) and node-postgres (`query`, $ bindings, as OutboxWriter expects).
 */
import type { Knex } from 'knex';
import type { TransactionRunner, UnitOfWork } from './transaction-helper.service.js';

export class KnexTransactionRunner implements TransactionRunner {
  constructor(private readonly db: Knex) {}

  transaction<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T> {
    return this.db.transaction((trx) => {
      const query = async (sql: string, bindings: readonly unknown[]) => (await trx.client.acquireConnection()).query(sql, [...bindings]);
      return work(Object.assign(trx, { query }) as unknown as UnitOfWork);
    });
  }
}
