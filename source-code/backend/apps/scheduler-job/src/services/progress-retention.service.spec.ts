/**
 * @file    progress-retention.service.spec.ts
 * @module  SchedulerJob
 * @story   US-CUS02-006
 * @subtask ST-CUS02-006-BE-01
 * @tc      TC-CUS02-006-J01, TC-CUS02-006-J02, TC-CUS02-006-P01, TC-CUS02-006-P02, TC-CUS02-006-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when the retention job runs, progress older than the tenant's retention period is removed in batches (one transaction per batch) and a customer who
 * signs in afterwards sees a fresh start (J01, P01); the retention rule of one tenant controls that tenant only, and a changed rule is used at the next run (J02, P02);
 * every run writes one audit entry for the tenant with what, when and the result, through the real audit writer (S01). A tenant with no rule loses nothing; a failed
 * batch is undone and reported for that tenant only; the other tenants still run.
 */
import { describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { RlsSession, TenantContext, TransactionHelper } from '@libs/database';
import { InMemoryTenantSettings } from '@libs/identity';
import { InMemoryProgressRepository, InMemoryStageState, RetentionFailedException, RetentionPolicy } from '@libs/learning';
import { ProgressRetentionJob } from './progress-retention.service.js';

const NOW = Date.parse('2026-12-27T12:00:00.000Z');
const DAY = 86_400_000;
const iso = (daysAgo: number) => new Date(NOW - daysAgo * DAY).toISOString();
const row = (id: string, tenant: string, customer: string, lesson: string, daysAgo: number, state = 'done') => ({ id, tenant_id: tenant, customer_id: customer, lesson_id: lesson, state, tip_index: 0, saved_at: iso(daysAgo) }) as never;
const look = { programmeName: 'P', logo: 'https://cdn.example.test/l.png', assistantName: 'G', assistantLabel: 'G', languages: ['en'] };
const times = { idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 28800 };
const keys = { async getKey() { return Buffer.alloc(32, 2); } };

function setup(options: { batch?: number; failOn?: (tenantId: string, call: number) => boolean; tenants?: string[] } = {}) {
  const repo = new InMemoryProgressRepository();
  const settings = new InMemoryTenantSettings();
  settings.seed('tA', { look, times, retentionDays: 30 });
  settings.seed('tB', { look, times, retentionDays: 365 });
  settings.seed('tC', { look, times });
  settings.retentionDays = async (t: string) => (t === 'tC' ? null : t === 'tA' ? held.A : 365);
  const held = { A: 30 };
  const entries = new InMemoryAuditEntryRepository();
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), entries, new LogMasker(), () => NOW + (n += 1), () => `e-${n}`);
  const ctx = new TenantContext();
  const database = {
    async transaction<T>(work: (trx: never) => Promise<T>): Promise<T> {
      const before = repo.rows.map((r) => ({ ...r }));
      try { return await work({ raw: async () => undefined, query: async () => ({ rows: [], rowCount: 0 }) } as never); } catch (e) {
        const proto = Object.getPrototypeOf(repo.rows[0] ?? {}) ?? Object.prototype;
        repo.rows.splice(0, repo.rows.length, ...before.map((r) => Object.assign(Object.create(proto), r)));
        throw e;
      }
    },
  };
  const calls: Record<string, number> = {};
  const progress = {
    async deleteOlderThan(tenantId: string, cutoff: string, limit: number) {
      calls[tenantId] = (calls[tenantId] ?? 0) + 1;
      const removed = await repo.deleteOlderThan(tenantId, cutoff, limit);
      if (options.failOn?.(tenantId, calls[tenantId] as number)) throw new Error('disk full for customer 98XXXXXX12');
      return removed;
    },
  };
  const reported: unknown[] = [];
  const job = new ProgressRetentionJob({
    tenants: { listTenantIds: async () => options.tenants ?? ['tA', 'tB', 'tC'] }, runner: { forTenant: (t, work) => ctx.run({ tenantId: t }, work) },
    policy: new RetentionPolicy(settings, () => NOW), progress, transaction: new TransactionHelper(database as never, new RlsSession(ctx)), audit,
    batchSize: options.batch ?? 100, onError: (e) => reported.push(e),
  });
  return { repo, job, entries, held, reported, calls, settings };
}
const left = (repo: InMemoryProgressRepository, tenant: string) => repo.rows.filter((r) => r.tenant_id === tenant).map((r) => r.id).sort();

describe('TC-CUS02-006-J01 TC-CUS02-006-P01: progress older than the retention period is removed and the customer starts fresh', () => {
  it('J01 removes the rows saved before the cut-off of the tenant (30 days) and keeps the newer ones', async () => {
    const { repo, job } = setup();
    for (const r of [row('old', 'tA', 'c1', 'l1', 31), row('edge', 'tA', 'c1', 'l2', 30), row('new', 'tA', 'c1', 'l3', 29)]) await repo.upsertStep('tA', r);
    const report = await job.run();
    expect(left(repo, 'tA')).toEqual(['edge', 'new']);
    expect(report).toMatchObject({ tenants: 3, removed: 1, failed: 0 });
  });
  it('P01 a customer whose progress is all older than the period signs in to a fresh start: nothing saved, nothing done, the first lesson is next', async () => {
    const { repo, job } = setup();
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l1', 90));
    await repo.upsertStep('tA', row('b', 'tA', 'c1', 'l2', 80));
    await job.run();
    expect(await repo.listByCustomer('tA', 'c1')).toEqual([]);
    const stages = new InMemoryStageState();
    stages.seed('tA', [{ stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] }]);
    const fresh = await stages.statesFor({ tenantId: 'tA', customerId: 'c1', steps: [] });
    expect(fresh).toMatchObject({ percent: 0, lessonsDone: 0, next: { lessonId: 'l1', tipIndex: 0 } });
  });
  it('step 2 the removal runs in batches, one transaction per batch: 5 old rows with a batch of 2 take three calls (2, 2, 1)', async () => {
    const { repo, job, calls } = setup({ batch: 2 });
    for (let i = 0; i < 5; i += 1) await repo.upsertStep('tA', row(`o${i}`, 'tA', 'c1', `l${i}`, 100 + i));
    const report = await job.run();
    expect(calls.tA).toBe(3);
    expect(repo.rows).toHaveLength(0);
    expect(report.removed).toBe(5);
  });
  it('step 2 a run with nothing old removes nothing and asks once', async () => {
    const { repo, job, calls } = setup();
    await repo.upsertStep('tA', row('new', 'tA', 'c1', 'l1', 1));
    expect((await job.run()).removed).toBe(0);
    expect(calls.tA).toBe(1);
  });
});

describe('TC-CUS02-006-J02 TC-CUS02-006-P02: the retention rule of a tenant controls that tenant only', () => {
  it('J02 the same age is removed in a tenant with 30 days and kept in a tenant with 365 days; a tenant with no rule loses nothing', async () => {
    const { repo, job, calls } = setup();
    for (const t of ['tA', 'tB', 'tC']) await repo.upsertStep(t, row(`x-${t}`, t, 'c1', 'l1', 100));
    await job.run();
    expect(left(repo, 'tA')).toEqual([]);
    expect(left(repo, 'tB')).toEqual(['x-tB']);
    expect(left(repo, 'tC')).toEqual(['x-tC']);
    expect(calls.tC).toBeUndefined();
  });
  it('P02 a changed rule is used at the next run: raising tenant A from 30 to 120 days keeps the 100 day old row', async () => {
    const { repo, job, held } = setup();
    await repo.upsertStep('tA', row('r', 'tA', 'c1', 'l1', 100));
    held.A = 120;
    await job.run();
    expect(left(repo, 'tA')).toEqual(['r']);
    held.A = 30;
    await job.run();
    expect(left(repo, 'tA')).toEqual([]);
  });
});

describe('TC-CUS02-006-S01: removal of progress writes an audit entry with what, when and the result', () => {
  it('S01 one entry for each tenant that has a rule and each run: who is the system, what says how many rows and the cut-off, when is a time, the result is applied', async () => {
    const { repo, job, entries } = setup();
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l1', 100));
    await repo.upsertStep('tA', row('a2', 'tA', 'c2', 'l1', 100));
    await job.run();
    const a = await entries.last('tA');
    expect(a?.actor_id).toBe('system');
    expect(a?.what).toMatch(/progress retention/);
    expect(a?.what).toMatch(/removed 2 /);
    expect(a?.what).toContain(iso(30));
    expect(a?.result).toBe('applied');
    expect(Number.isNaN(Date.parse(a?.occurred_at ?? ''))).toBe(false);
    expect((await entries.last('tB'))?.what).toMatch(/removed 0 /);
    expect(await entries.last('tC')).toBeUndefined();
  });
  it('S01 the entry holds no customer, lesson, name or number', async () => {
    const { repo, job, entries } = setup();
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l-secret', 100));
    await job.run();
    const e = await entries.last('tA');
    expect(`${e?.what} ${e?.actor_id}`).not.toMatch(/c1|l-secret|\b\d{10}\b/);
  });
  it('S01 a failed removal writes an entry with the result failure for that tenant', async () => {
    const { repo, job, entries } = setup({ failOn: (t) => t === 'tA' });
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l1', 100));
    await job.run();
    const a = await entries.last('tA');
    expect(a?.result).toBe('failure');
    expect(a?.what).toMatch(/progress retention failed/);
  });
});

describe('ProgressRetentionJob.run (steps and failures)', () => {
  it('step 4 a failed batch is undone and reported as RetentionFailedException (masked) for that tenant only; the other tenants still run', async () => {
    const { repo, job, reported } = setup({ failOn: (t) => t === 'tA' });
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l1', 100));
    await repo.upsertStep('tB', row('b', 'tB', 'c1', 'l1', 400));
    const report = await job.run();
    expect(left(repo, 'tA')).toEqual(['a']);
    expect(left(repo, 'tB')).toEqual([]);
    expect(report).toMatchObject({ failed: 1, removed: 1 });
    expect(reported).toHaveLength(1);
    expect(reported[0]).toBeInstanceOf(RetentionFailedException);
    expect(JSON.stringify((reported[0] as RetentionFailedException).toBody('r'))).not.toMatch(/98XXXXXX12|tA/);
  });
  it('rollback the second batch fails after it deleted: that batch is undone, the first batch stays removed', async () => {
    const { repo, job } = setup({ batch: 2, failOn: (t, call) => t === 'tA' && call === 2 });
    for (let i = 0; i < 4; i += 1) await repo.upsertStep('tA', row(`o${i}`, 'tA', 'c1', `l${i}`, 100 + i));
    await job.run();
    expect(left(repo, 'tA')).toHaveLength(2);
  });
  it('a bad batch size is refused at the start, and a failure in every tenant is reported and counted, never thrown', async () => {
    expect(() => new ProgressRetentionJob({ batchSize: 0 } as never)).toThrow(/batch/);
    const { repo, job, reported } = setup({ failOn: () => true });
    await repo.upsertStep('tA', row('a', 'tA', 'c1', 'l1', 100));
    await repo.upsertStep('tB', row('b', 'tB', 'c1', 'l1', 400));
    await expect(job.run()).resolves.toMatchObject({ failed: 2, removed: 0 });
    expect(reported).toHaveLength(2);
  });
});
