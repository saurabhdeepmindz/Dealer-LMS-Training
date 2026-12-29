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
 * In plain words: what TransactionHelper uses to open a real transaction.
 */
import type { Knex } from 'knex';
import type { TransactionRunner, UnitOfWork } from './transaction-helper.service.js';

export class KnexTransactionRunner implements TransactionRunner {
  constructor(private readonly db: Knex) {}

  transaction<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T> {
    return this.db.transaction((trx) => work(trx as unknown as UnitOfWork));
  }
}
