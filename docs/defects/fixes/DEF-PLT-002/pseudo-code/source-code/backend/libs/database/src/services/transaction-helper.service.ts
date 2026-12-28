// @fix DEF-PLT-002 (proposal A) · pseudo-code
// source-code/backend/libs/database/src/services/transaction-helper.service.ts
//
// ADD currentTransaction(): the transaction of the running TransactionHelper.run, or nothing.
// Everything else unchanged.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
/**
 * @file    transaction-helper.service.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/transaction-helper.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-01
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TransactionHelper: run, afterCommit. All-or-nothing actions and effects after commit. In plain words: Wrap the multi-step action in run(fn); register cache fills with afterCommit(fn).
 */

import { AsyncLocalStorage } from 'node:async_hooks';
import { BaseException } from '@libs/common';
import { ActionFailedException } from '../errors/action-failed.exception.js';
import type { SqlRunner } from '../sql-runner.js';
import type { SqlTransaction } from './rls-session.service.js';

/** One open transaction: it can run a statement with bindings in two ways (the shape of a node-postgres client or a knex transaction). */
export interface UnitOfWork extends SqlTransaction, SqlRunner {}

/** What the helper needs from the database client: open a transaction, commit when the function ends well, roll back when it throws. */
export interface TransactionRunner {
  transaction<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T>;
}

/** What the helper needs from RlsSession. */
export interface TenantBinder {
  bind(trx: SqlTransaction): Promise<void>;
}

export type AfterCommitHook = () => Promise<void>;

interface OpenUnit {
  readonly trx: UnitOfWork;
  readonly hooks: AfterCommitHook[];
}

const open = new AsyncLocalStorage<OpenUnit>();
/** The transaction opened by TransactionHelper.run for this request, if there is one. Repositories join it. */
export const currentTransaction = (): UnitOfWork | undefined => open.getStore()?.trx;
const isRefusal = (e: unknown): e is BaseException => e instanceof BaseException && e.status >= 400 && e.status < 500;

/**
 * TransactionHelper: run, afterCommit. All-or-nothing actions and effects after commit.
 * In plain words: Wrap the multi-step action in run(fn); register cache fills with afterCommit(fn).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-01
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-01
 * @contract none
 * @ac       AC-US-PLT01-006-01
 * @ac       AC-US-PLT01-006-02
 * @owasp A04 AC-SEC-PLT-25
 * @owasp A04 AC-SEC-PLT-26
 * @dependencies RlsSession.bind
 */
export class TransactionHelper {
  constructor(
    private readonly database: TransactionRunner,
    private readonly rls: TenantBinder,
    private readonly onHookError: (error: unknown) => void = () => {},
  ) {}

  /**
   * Runs `work` in one transaction: opens it, binds the tenant (RlsSession), runs the work, commits. Any error rolls back, drops the
   * after-commit hooks and becomes ActionFailedException (a deliberate 4xx refusal goes up unchanged). After the commit the hooks run.
   * A run inside a run joins the transaction already open, so the whole is one unit.
   */
  async run<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T> {
    const joined = open.getStore();
    if (joined) return work(joined.trx);
    const hooks: AfterCommitHook[] = [];
    let result: T;
    try {
      result = await this.database.transaction(async (trx) => {
        await this.rls.bind(trx);
        return open.run({ trx, hooks }, () => work(trx));
      });
    } catch (error) {
      hooks.length = 0;
      throw isRefusal(error) ? error : new ActionFailedException(error);
    }
    await this.runHooks(hooks);
    return result;
  }

  /** Registers a side effect (clear a cache, revoke a session, send mail) that runs only after the open transaction commits. */
  afterCommit(hook: AfterCommitHook): void {
    const unit = open.getStore();
    if (!unit) throw new Error('afterCommit can only be used inside TransactionHelper.run');
    unit.hooks.push(hook);
  }

  private async runHooks(hooks: AfterCommitHook[]): Promise<void> {
    for (const hook of hooks) {
      try {
        await hook();
      } catch (error) {
        this.onHookError(error);
      }
    }
  }
}
