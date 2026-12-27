/**
 * @file    transaction-helper.service.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-01
 * @tc      TC-PLT01-006-S01, TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a multi-step action is all-or-nothing: the tenant is bound first, a failing step undoes the earlier writes,
 * and side effects (cache clear, session revoke, mail) run only after the commit, never after a rollback.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ActionFailedException } from '../errors/action-failed.exception.js';
import { TenantContext } from '../tenant-context.js';
import { RlsSession } from './rls-session.service.js';
import { TransactionHelper } from './transaction-helper.service.js';

const ctx = new TenantContext();

/** A database in memory: writes go to a pending list and become real only when the transaction function ends well. */
const dbOf = () => {
  const log: string[] = [];
  const committed: string[] = [];
  const db = {
    log,
    committed,
    async transaction<T>(fn: (trx: never) => Promise<T>): Promise<T> {
      const pending: string[] = [];
      const trx = {
        async raw(sql: string) { log.push(`raw:${sql.slice(0, 22)}`); },
        async query(sql: string) { pending.push(sql); return { rows: [], rowCount: 1 }; },
      };
      log.push('begin');
      try {
        const out = await fn(trx as never);
        committed.push(...pending);
        log.push('commit');
        return out;
      } catch (e) {
        log.push('rollback');
        throw e;
      }
    },
  };
  return db;
};
const make = (hookErrors: unknown[] = []) => {
  const db = dbOf();
  return { db, helper: new TransactionHelper(db, new RlsSession(ctx), (e) => hookErrors.push(e)), hookErrors };
};

describe('TransactionHelper.run', () => {
  it('binds the tenant first, then runs the function inside the transaction, then commits (step order)', async () => {
    const { db, helper } = make();
    const out = await ctx.run({ tenantId: 't-1' }, () => helper.run(async (trx) => { await trx.query('insert a', []); return 'ok'; }));
    expect(out).toBe('ok');
    expect(db.log[0]).toBe('begin');
    expect(db.log[1]).toMatch(/^raw:select set_config/);
    expect(db.log.at(-1)).toBe('commit');
    expect(db.committed).toEqual(['insert a']);
  });

  it('a failing second step undoes the first and the caller gets ActionFailedException (TC-PLT01-006-S01)', async () => {
    const { db, helper } = make();
    const cause = new Error('second write failed');
    const e = await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async (trx) => { await trx.query('insert first', []); throw cause; }),
    ).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ActionFailedException);
    expect((e as ActionFailedException).cause).toBe(cause);
    expect(db.committed).toEqual([]);
    expect(db.log.at(-1)).toBe('rollback');
  });

  it('lets a deliberate refusal (a 4xx BaseException) go up unchanged, after the rollback', async () => {
    const { db, helper } = make();
    const refusal = new BaseException('NO', 'refused', 403);
    const e = await ctx.run({ tenantId: 't-1' }, () => helper.run(async () => { throw refusal; })).catch((x: unknown) => x);
    expect(e).toBe(refusal);
    expect(db.log.at(-1)).toBe('rollback');
  });

  it('refuses to start without a tenant in the scope (nothing is opened to write to)', async () => {
    const { helper } = make();
    await expect(helper.run(async () => 1)).rejects.toThrow();
  });

  it('a run inside a run joins the same transaction (one all-or-nothing unit)', async () => {
    const { db, helper } = make();
    await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async () => { await helper.run(async (inner) => { await inner.query('insert inner', []); }); throw new Error('outer fails'); }),
    ).catch(() => undefined);
    expect(db.log.filter((l) => l === 'begin')).toHaveLength(1);
    expect(db.committed).toEqual([]);
  });
});

describe('TransactionHelper.afterCommit (TC-PLT01-006-S02)', () => {
  it('runs the hook only after the commit, in the order given', async () => {
    const { db, helper } = make();
    const seen: string[] = [];
    await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async () => {
        helper.afterCommit(async () => { seen.push(`first after ${db.log.at(-1)}`); });
        helper.afterCommit(async () => { seen.push('second'); });
        seen.push('in the action');
      }),
    );
    expect(seen).toEqual(['in the action', 'first after commit', 'second']);
  });

  it('drops the hooks when the action is rolled back: no cache clear, no session revoke, no mail', async () => {
    const { helper } = make();
    let ran = false;
    await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async () => { helper.afterCommit(async () => { ran = true; }); throw new Error('step failed'); }),
    ).catch(() => undefined);
    expect(ran).toBe(false);
  });

  it('a hook that fails does not turn a committed action into a failed one; it is reported', async () => {
    const hookErrors: unknown[] = [];
    const { helper } = make(hookErrors);
    const out = await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async () => { helper.afterCommit(async () => { throw new Error('mail down'); }); return 'done'; }),
    );
    expect(out).toBe('done');
    expect(hookErrors).toHaveLength(1);
  });

  it('refuses a hook set outside a transaction', () => {
    expect(() => make().helper.afterCommit(async () => {})).toThrow();
  });

  it('does not carry hooks over to the next action', async () => {
    const { helper } = make();
    let runs = 0;
    await ctx.run({ tenantId: 't-1' }, async () => {
      await helper.run(async () => { helper.afterCommit(async () => { runs += 1; }); });
      await helper.run(async () => {});
    });
    expect(runs).toBe(1);
  });
});
