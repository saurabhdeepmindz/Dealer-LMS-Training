/**
 * @file    plt01-006-all-or-nothing.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform keeps a multi-step action all-or-nothing and releases side
 * effects only after commit", run against the built classes: the transaction helper, the outbox writer, the in-memory outbox
 * repository, the dispatcher and the worker processor, over a small database in memory (writes become real only on commit).
 * Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import {
  ActionFailedException,
  InMemoryOutboxEntryRepository,
  OutboxWriter,
  RlsSession,
  TenantContext,
  TransactionHelper,
} from '@libs/database';
import type { UnitOfWork } from '@libs/database';
import { OutboxDispatcher, RetryPolicy } from '@libs/messaging';
import { OutboxProcessor } from '../../apps/background-worker/src/processors/outbox.processor.js';

const ctx = new TenantContext();
const NOW = new Date('2026-12-27T10:00:00.000Z');

/** A database in memory: rows written inside a transaction are visible to others only after the commit. */
const world = () => {
  const table = new Map<string, string>([['course:1', 'old title']]);
  const outbox = new InMemoryOutboxEntryRepository();
  const database = {
    async transaction<T>(work: (trx: UnitOfWork) => Promise<T>): Promise<T> {
      const writes: [string, string][] = [];
      const trx = {
        async raw() {},
        async query(sql: string, bindings: readonly unknown[]) { writes.push([String(bindings[0]), String(bindings[1])]); return { rows: [], rowCount: 1 }; },
      } as unknown as UnitOfWork;
      try {
        const out = await work(trx);
        for (const [k, v] of writes) table.set(k, v);
        outbox.commit();
        return out;
      } catch (e) {
        outbox.discard();
        throw e;
      }
    },
  };
  const helper = new TransactionHelper(database, new RlsSession(ctx));
  const writer = new OutboxWriter(outbox, ctx, () => NOW.getTime());
  return { table, outbox, helper, writer };
};

describe('US-PLT01-006 security tests', () => {
  /**
   * @tc TC-PLT01-006-S01
   * @ac AC-US-PLT01-006-01
   * @owasp AC-SEC-PLT-25
   * Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error.
   */
  it('TC-PLT01-006-S01 a failing step undoes every earlier write of the action and the caller gets the standard error', async () => {
    const { table, helper } = world();
    const failure = await ctx
      .run({ tenantId: 't-1' }, () =>
        helper.run(async (trx) => {
          await trx.query('write', ['course:1', 'new title']);
          await trx.query('write', ['course:2', 'second row']);
          throw new Error('third step failed: constraint "course_pkey" on host 10.1.2.3');
        }),
      )
      .catch((e: unknown) => e);
    expect(failure).toBeInstanceOf(ActionFailedException);
    expect((failure as BaseException).status).toBe(500);
    expect(table.get('course:1')).toBe('old title');
    expect(table.has('course:2')).toBe(false);
    const body = (failure as BaseException).toBody('req-12345678');
    expect(Object.keys(body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(body)).not.toMatch(/course_pkey|10\.1\.2\.3|constraint/);
  });

  /**
   * @tc TC-PLT01-006-S02
   * @ac AC-US-PLT01-006-02
   * @owasp AC-SEC-PLT-26
   * Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value.
   */
  it('TC-PLT01-006-S02 effects follow only a commit, through the outbox, and none after a rollback; a mid-action read cannot leave the old value in the cache', async () => {
    const { table, outbox, helper, writer } = world();
    const cache = new Map<string, string>();
    const read = (key: string) => {
      if (!cache.has(key)) cache.set(key, table.get(key) ?? '');
      return cache.get(key);
    };
    const dispatcher = new OutboxDispatcher();
    const done: string[] = [];
    dispatcher.register('cache.clear', async (p) => { cache.delete(String(p.key)); done.push('cache.clear'); });
    dispatcher.register('session.revoke', async () => { done.push('session.revoke'); });
    dispatcher.register('mail.send', async () => { done.push('mail.send'); });
    const events: string[] = [];
    const processor = new OutboxProcessor({
      repository: outbox, dispatcher, retry: new RetryPolicy({ maxAttempts: 3, baseDelayMs: 1000, maxDelayMs: 8000 }),
      events: { emit: (k: string) => events.push(k) }, batchSize: 50, leaseSeconds: 60, now: () => NOW,
    });
    const effects = (trx: UnitOfWork) =>
      Promise.all([writer.add(trx, 'cache.clear', { key: 'course:1' }), writer.add(trx, 'session.revoke', { sessionId: 's-1' }), writer.add(trx, 'mail.send', { to: 'u-1' })]);

    // rolled back: none of the effects happens, none is queued
    await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async (trx) => { await trx.query('write', ['course:1', 'rolled back']); await effects(trx); throw new Error('step failed'); }),
    ).catch(() => undefined);
    expect((await processor.run()).claimed).toBe(0);
    expect(done).toEqual([]);

    // committed: a reader in the middle of the action fills the cache with the OLD value; after the commit the outbox clears it
    expect(read('course:1')).toBe('old title');
    await ctx.run({ tenantId: 't-1' }, () =>
      helper.run(async (trx) => {
        await trx.query('write', ['course:1', 'new title']);
        expect(read('course:1')).toBe('old title');
        await effects(trx);
      }),
    );
    expect(done).toEqual([]);
    expect(cache.get('course:1')).toBe('old title');
    expect(await processor.run()).toEqual({ claimed: 3, done: 3, retried: 0, gaveUp: 0 });
    expect(done.sort()).toEqual(['cache.clear', 'mail.send', 'session.revoke']);
    expect(read('course:1')).toBe('new title');

    // delivery must not be lost: a failing handler is retried, not dropped
    dispatcher.register('late.effect', async () => { throw new Error('down'); });
    await ctx.run({ tenantId: 't-1' }, () => helper.run(async (trx) => { await writer.add(trx, 'late.effect', {}); }));
    expect(await processor.run()).toMatchObject({ claimed: 1, retried: 1 });
    expect(events).toEqual([]);
  });
});
