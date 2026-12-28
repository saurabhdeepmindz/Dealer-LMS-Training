// @fix DEF-PLT-002 (proposal A) · pseudo-code
// source-code/backend/libs/database/src/services/knex-transaction-runner.service.ts
//
// KnexTransactionRunner implements TransactionRunner:
//   transaction(work) RETURN db.transaction(trx => work(trx))
// TransactionHelper and RlsSession stay: the tenant is set with set_config(..., true), so it ends with the transaction.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
import type { Knex } from 'knex';
import type { TransactionRunner, UnitOfWork } from './transaction-helper.service.js';

/** What TransactionHelper uses to open a real transaction. */
export class KnexTransactionRunner implements TransactionRunner {
  constructor(private readonly db: Knex) {}

  transaction<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T> {
    return this.db.transaction((trx) => work(trx as unknown as UnitOfWork));
  }
}
