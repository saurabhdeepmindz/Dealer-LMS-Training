/**
 * @file    customer-idle-sweep.service.spec.ts
 * @module  SchedulerJob
 * @story   US-CUS02-003
 * @subtask ST-CUS02-003-BE-06
 * @tc      TC-CUS02-003-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every run, tenant by tenant, the sweep ends the sessions that were quiet for longer than the idle limit of the tenant through the one shared end
 * (revoked, off the active list, audit entry with the reason idle-timeout) (S02); a request that came in after the list was read wins over the sweep; one failure
 * never stops the others; another tenant's sessions are never touched.
 */
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SessionEnd } from '@libs/core';
import { IdleSessionPolicy, InMemorySessionRepository, InMemoryTenantSettings, Session, SessionSettingsProvider } from '@libs/identity';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { CustomerIdleSweep } from './customer-idle-sweep.service.js';

const NOW = Date.parse('2026-12-27T12:00:00.000Z');
const iso = (ms: number) => new Date(ms).toISOString();
const row = (id: string, ago: number, over: Record<string, unknown> = {}) => Session.from({
  id, tenant_id: 't1', owner_id: `o-${id}`, family_id: `f-${id}`, refresh_hash: createHash('sha256').update(`${id}-${String(over.tenant_id ?? 't1')}`).digest('hex'), status: 'active',
  issued_at: iso(NOW - 7200_000), last_seen_at: iso(NOW - ago * 1000), absolute_expires_at: iso(NOW + 3600_000), ended_reason: null, ...over,
} as never);

function setup(options: { tenants?: string[]; endFails?: (family: string) => boolean; batch?: number } = {}) {
  const repo = new InMemorySessionRepository();
  const audit: { tenantId: string; what: string; result: string }[] = [];
  const shared = new SessionEnd(repo, { async record(e) { audit.push(e); } }, { run: (w) => w() });
  const ender = { async end(target: { tenantId: string; familyId: string }, reason: 'idle-timeout') { if (options.endFails?.(target.familyId)) throw new Error('boom'); return shared.end(target, reason, 'system'); } };
  const settings = new InMemoryTenantSettings();
  const policy = new IdleSessionPolicy(new SessionSettingsProvider(settings, new CustomerSessionConfig({}).values()), { session: () => ({ absoluteSeconds: 28800 }) }, () => NOW);
  const reported: unknown[] = [];
  const entered: string[] = [];
  const job = new CustomerIdleSweep({
    tenants: { listTenantIds: async () => options.tenants ?? ['t1', 't2'] }, runner: { forTenant: async (t, work) => { entered.push(t); return work(); } },
    policy, sessions: repo, ender, transaction: { run: (w) => w() }, now: () => NOW, batchSize: options.batch ?? 100, onError: (e) => reported.push(e),
  });
  return { repo, audit, job, reported, entered, settings };
}

describe('TC-CUS02-003-S02: an idle time-out revokes, removes from the active list and writes the audit entry', () => {
  it('S02 ends a session quiet for longer than 110 seconds: revoked with the reason idle-timeout, off the active list, one audit entry', async () => {
    const { repo, audit, job } = setup();
    await repo.insert(row('a', 111));
    const report = await job.run();
    const s = await repo.findById('t1', 'a');
    expect(s?.status).toBe('revoked');
    expect(s?.ended_reason).toBe('idle-timeout');
    expect(await repo.listActive('t1', 'o-a')).toEqual([]);
    expect(audit).toHaveLength(1);
    expect(audit[0]?.what).toMatch(/idle-timeout/);
    expect(audit[0]?.result).toBe('applied');
    expect(report).toEqual({ tenants: 2, ended: 1, failed: 0 });
  });

  it('S02 the audit entry names no mobile number or name', async () => {
    const { repo, audit, job } = setup();
    await repo.insert(row('a', 500));
    await job.run();
    expect(JSON.stringify(audit)).not.toMatch(/\b\d{10}\b|name/i);
  });
});

describe('CustomerIdleSweep.run', () => {
  it('step 1 uses the idle limit of the tenant: the one set (200 + 40) and the default (110)', async () => {
    const { repo, job, settings } = setup();
    settings.seed('t1', { look: { programmeName: 'P', logo: 'https://cdn.example.test/l.png', assistantName: 'G', assistantLabel: 'G', languages: ['en'] }, times: { idleSeconds: 200, noticeSeconds: 40, absoluteSeconds: 14400 } });
    await repo.insert(row('quiet', 200));
    await repo.insert(row('gone', 241));
    await job.run();
    expect((await repo.findById('t1', 'quiet'))?.status).toBe('active');
    expect((await repo.findById('t1', 'gone'))?.status).toBe('revoked');
  });

  it('step 1 a phone with a longer limit is not ended early: the sweep uses the longest limit of the tenant', async () => {
    const { repo, job, settings } = setup();
    settings.seed('t1', { look: { programmeName: 'P', logo: 'https://cdn.example.test/l.png', assistantName: 'G', assistantLabel: 'G', languages: ['en'] }, times: { idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 14400, phone: { idleSeconds: 600, noticeSeconds: 60 } } });
    await repo.insert(row('p', 300));
    await job.run();
    expect((await repo.findById('t1', 'p'))?.status).toBe('active');
  });

  it('step 2 leaves a live session, a used one and the sessions of another tenant untouched', async () => {
    const { repo, job } = setup({ tenants: ['t1'] });
    await repo.insert(row('live', 10));
    await repo.insert(row('other', 9999, { tenant_id: 't2' }));
    await job.run();
    expect((await repo.findById('t1', 'live'))?.status).toBe('active');
    expect((await repo.findById('t2', 'other'))?.status).toBe('active');
  });

  it('step 3 a request that arrived after the list was read wins over the sweep', async () => {
    const { repo, job } = setup({ tenants: ['t1'] });
    await repo.insert(row('busy', 500));
    const real = repo.listIdleBefore.bind(repo);
    repo.listIdleBefore = async (...a) => { const found = await real(...a); await repo.touch('t1', 'busy', iso(NOW - 5000)); return found; };
    const report = await job.run();
    expect((await repo.findById('t1', 'busy'))?.status).toBe('active');
    expect(report.ended).toBe(0);
  });

  it('step 3 ends a family once even when it has several rows', async () => {
    const { repo, audit, job } = setup({ tenants: ['t1'] });
    await repo.insert(row('x1', 500, { family_id: 'fam' }));
    await repo.insert(row('x2', 400, { family_id: 'fam' }));
    expect((await job.run()).ended).toBe(1);
    expect(audit).toHaveLength(1);
  });

  it('step 4 one failure never stops the others and is reported', async () => {
    const { repo, job, reported } = setup({ tenants: ['t1'], endFails: (f) => f === 'f-bad' });
    await repo.insert(row('bad', 900));
    await repo.insert(row('good', 800));
    const report = await job.run();
    expect(report).toEqual({ tenants: 1, ended: 1, failed: 1 });
    expect((await repo.findById('t1', 'good'))?.status).toBe('revoked');
    expect(reported).toHaveLength(1);
  });

  it('a tenant that fails as a whole is counted and the next tenant is still swept', async () => {
    const { repo, job, reported, entered } = setup();
    await repo.insert(row('t2s', 900, { tenant_id: 't2' }));
    const real = repo.listIdleBefore.bind(repo);
    repo.listIdleBefore = async (t, ...a) => { if (t === 't1') throw new Error('store down'); return real(t, ...a); };
    const report = await job.run();
    expect(entered).toEqual(['t1', 't2']);
    expect(report).toEqual({ tenants: 2, ended: 1, failed: 1 });
    expect(reported).toHaveLength(1);
  });

  it('works through a long list in batches', async () => {
    const { repo, job } = setup({ tenants: ['t1'], batch: 2 });
    for (let i = 0; i < 5; i += 1) await repo.insert(row(`b${i}`, 900 + i));
    expect((await job.run()).ended).toBe(5);
  });

  it('refuses a batch size that is not a whole number from 1 up', () => {
    const make = (batchSize: number) => new CustomerIdleSweep({ tenants: { listTenantIds: async () => [] }, runner: { forTenant: (_t, w) => w() }, policy: { limitFor: async () => 1 }, sessions: new InMemorySessionRepository(), ender: { end: async () => ({}) }, transaction: { run: (w) => w() }, now: () => NOW, batchSize });
    for (const bad of [0, -1, 1.5]) expect(() => make(bad)).toThrow('batch size');
  });
});
