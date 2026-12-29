/**
 * @file    session-cleanup.service.spec.ts
 * @module  SchedulerJob
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-09
 * @tc      TC-PLT01-010-S01, TC-PLT01-010-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a scheduled job ends the sessions that are idle too long or too old, tenant by tenant, only through the one shared
 * end function (so each end is revoked, listed out and audited). One failing session or tenant does not stop the others.
 */
import { describe, expect, it } from 'vitest';
import { InMemorySessionRepository, Session } from '@libs/identity';
import { SessionCleanup } from './session-cleanup.service.js';

const NOW = Date.parse('2026-12-27T12:00:00.000Z');
const limits = { idleSeconds: 900, absoluteSeconds: 28800 };
const row = (over: Record<string, unknown> = {}) =>
  Session.from({
    id: 's-1', tenant_id: 't-1', owner_id: 'u-1', family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active',
    issued_at: '2026-12-27T11:50:00.000Z', last_seen_at: '2026-12-27T11:55:00.000Z', absolute_expires_at: '2026-12-27T19:50:00.000Z', ended_reason: null, ...over,
  } as never);

function setup(tenants: string[] = ['t-1', 't-2'], options: { endFails?: (familyId: string) => boolean; batch?: number } = {}) {
  const repo = new InMemorySessionRepository();
  const ended: { tenantId: string; familyId: string; reason: string }[] = [];
  const ender = {
    async end(target: { tenantId: string; familyId: string }, reason: string) {
      if (options.endFails?.(target.familyId)) throw new Error('boom');
      ended.push({ tenantId: target.tenantId, familyId: target.familyId, reason });
      await repo.revokeFamily(target.tenantId, target.familyId, reason);
    },
  };
  const reported: unknown[] = [];
  const entered: string[] = [];
  const job = new SessionCleanup(
    repo, { listTenantIds: async () => tenants }, ender, { forTenant: async (t, work) => { entered.push(t); return work(); } },
    () => NOW, limits, { batchSize: options.batch ?? 100, onError: (e) => reported.push(e) },
  );
  return { repo, ended, entered, reported, job };
}

describe('SessionCleanup.run', () => {
  it('ends an idle session (reason idle-timeout) and an old one (absolute-timeout) and leaves a live one', async () => {
    const { repo, ended, job } = setup();
    await repo.insert(row({ id: 's-idle', family_id: 'f-idle', refresh_hash: 'b'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await repo.insert(row({ id: 's-old', family_id: 'f-old', refresh_hash: 'c'.repeat(64), last_seen_at: '2026-12-27T11:59:00.000Z', absolute_expires_at: '2026-12-27T12:00:00.000Z' }));
    await repo.insert(row({ id: 's-live', family_id: 'f-live', refresh_hash: 'd'.repeat(64) }));
    const out = await job.run();
    expect(out).toEqual({ tenants: 2, ended: 2, failed: 0 });
    expect(ended.map((e) => [e.familyId, e.reason]).sort()).toEqual([['f-idle', 'idle-timeout'], ['f-old', 'absolute-timeout']]);
    expect((await repo.findById('t-1', 's-live'))?.status).toBe('active');
  });

  it('works tenant by tenant, inside the tenant of each', async () => {
    const { repo, entered, ended, job } = setup();
    await repo.insert(row({ id: 'a', family_id: 'fa', refresh_hash: 'b'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await repo.insert(row({ id: 'b', tenant_id: 't-2', family_id: 'fb', refresh_hash: 'c'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await job.run();
    expect(entered).toEqual(['t-1', 't-2']);
    expect(ended.map((e) => e.tenantId).sort()).toEqual(['t-1', 't-2']);
  });

  it('ends a family once even when it has more than one expired row', async () => {
    const { repo, ended, job } = setup(['t-1']);
    await repo.insert(row({ id: 'a', refresh_hash: 'b'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await repo.insert(row({ id: 'b', refresh_hash: 'c'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await job.run();
    expect(ended).toHaveLength(1);
  });

  it('takes the sessions in batches until none is left', async () => {
    const { repo, ended, job } = setup(['t-1'], { batch: 2 });
    for (let i = 0; i < 5; i += 1) await repo.insert(row({ id: `s-${i}`, family_id: `f-${i}`, refresh_hash: String(i).repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    const out = await job.run();
    expect(out.ended).toBe(5);
    expect(ended).toHaveLength(5);
  });

  it('keeps going when one end fails, reports it and counts it; a failing family does not loop forever', async () => {
    const { repo, ended, reported, job } = setup(['t-1'], { endFails: (f) => f === 'f-bad', batch: 1 });
    await repo.insert(row({ id: 'bad', family_id: 'f-bad', refresh_hash: 'b'.repeat(64), last_seen_at: '2026-12-27T11:00:00.000Z' }));
    await repo.insert(row({ id: 'good', family_id: 'f-good', refresh_hash: 'c'.repeat(64), last_seen_at: '2026-12-27T11:01:00.000Z' }));
    const out = await job.run();
    expect(out).toEqual({ tenants: 1, ended: 1, failed: 1 });
    expect(ended.map((e) => e.familyId)).toEqual(['f-good']);
    expect(reported).toHaveLength(1);
  });

  it('keeps going when a whole tenant fails', async () => {
    const repo = new InMemorySessionRepository();
    const reported: unknown[] = [];
    const job = new SessionCleanup(
      repo, { listTenantIds: async () => ['t-1', 't-2'] }, { async end() {} }, { forTenant: async (t, work) => { if (t === 't-1') throw new Error('no access'); return work(); } },
      () => NOW, limits, { batchSize: 10, onError: (e) => reported.push(e) },
    );
    const out = await job.run();
    expect(out).toEqual({ tenants: 2, ended: 0, failed: 1 });
    expect(reported).toHaveLength(1);
  });

  it('refuses a batch size that is not a whole number from 1', () => {
    for (const bad of [0, -1, 1.5]) expect(() => new SessionCleanup(new InMemorySessionRepository(), { listTenantIds: async () => [] }, { async end() {} }, { forTenant: async (_t, w) => w() }, () => NOW, limits, { batchSize: bad })).toThrow();
  });
});

describe('SessionCleanup removal of long-ended sessions (DEF-PLT-013)', () => {
  const job = (sessions: { deleteEndedBefore: (cutoff: Date) => Promise<number> }, reported: unknown[] = []) =>
    new SessionCleanup({ listExpired: async () => [] }, { listTenantIds: async () => ['t-1'] }, { end: async () => undefined }, { forTenant: async (_t, work) => work() },
      () => NOW, limits, { batchSize: 10, removal: { sessions, keepSeconds: 2592000 }, onError: (e) => reported.push(e) });

  it('removes what ended longer ago than the keeping time and reports how many', async () => {
    const cutoffs: Date[] = [];
    const out = await job({ deleteEndedBefore: async (c) => { cutoffs.push(c); return 4; } }).run();
    expect(out).toEqual({ tenants: 1, ended: 0, failed: 0, removed: 4 });
    expect(cutoffs).toEqual([new Date(NOW - 2592000 * 1000)]);
  });

  it('counts and reports a removal that fails, and the run still ends', async () => {
    const reported: unknown[] = [];
    const out = await job({ deleteEndedBefore: async () => { throw new Error('boom'); } }, reported).run();
    expect(out).toEqual({ tenants: 1, ended: 0, failed: 1, removed: 0 });
    expect(reported).toHaveLength(1);
  });
});
