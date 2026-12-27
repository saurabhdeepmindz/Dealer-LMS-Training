/**
 * @file    audit-chain-check.service.spec.ts
 * @module  SchedulerJob
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-09
 * @tc      TC-PLT01-012-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a scheduled job checks the audit chain of every tenant and raises an alarm event for each tenant whose chain is
 * broken, naming the tenant only (never an entry's content); a check that cannot run is also an alarm; the job keeps going.
 */
import { describe, expect, it } from 'vitest';
import { AuditChainCheck } from './audit-chain-check.service.js';

const ok = (n: number) => ({ ok: true as const, checked: n });
const bad = { ok: false as const, entryId: 'a-3', index: 2, reason: 'hash-mismatch' as const };

function setup(reports: Record<string, unknown>, over: { forTenantFails?: string } = {}) {
  const events: { kind: string; detail?: unknown }[] = [];
  const entered: string[] = [];
  const job = new AuditChainCheck(
    { listTenantIds: async () => Object.keys(reports) },
    { forTenant: async (t, work) => { entered.push(t); if (t === over.forTenantFails) throw new Error('no access'); return work(); } },
    { async verify(t: string) { const r = reports[t]; if (r instanceof Error) throw r; return r as never; } },
    { emit: (kind, detail) => { events.push({ kind, detail }); } },
  );
  return { events, entered, job };
}

describe('AuditChainCheck.run', () => {
  it('reports every tenant as good when all chains are intact, and raises nothing', async () => {
    const { events, job } = setup({ 't-1': ok(5), 't-2': ok(0) });
    expect(await job.run()).toEqual({ tenants: 2, checked: 5, broken: [], failed: 0 });
    expect(events).toEqual([]);
  });

  it('raises audit_chain_broken for each broken tenant, naming the tenant only, and lists them', async () => {
    const { events, job } = setup({ 't-1': ok(5), 't-2': bad });
    const out = await job.run();
    expect(out.broken).toEqual([{ tenantId: 't-2', entryId: 'a-3', reason: 'hash-mismatch' }]);
    expect(events).toEqual([{ kind: 'audit_chain_broken', detail: { tenant: 't-2' } }]);
    expect(JSON.stringify(events)).not.toContain('a-3');
  });

  it('works tenant by tenant, inside the tenant of each', async () => {
    const { entered, job } = setup({ 't-1': ok(1), 't-2': ok(1) });
    await job.run();
    expect(entered).toEqual(['t-1', 't-2']);
  });

  it('counts a tenant that cannot be checked as failed, raises audit_chain_check_failed, and goes on to the next', async () => {
    const { events, job } = setup({ 't-1': ok(1), 't-2': new Error('db down'), 't-3': ok(2) });
    const out = await job.run();
    expect(out).toMatchObject({ tenants: 3, checked: 3, failed: 1 });
    expect(events).toEqual([{ kind: 'audit_chain_check_failed', detail: { tenant: 't-2' } }]);
  });

  it('counts a tenant that cannot be entered as failed too', async () => {
    const { events, job } = setup({ 't-1': ok(1), 't-2': ok(1) }, { forTenantFails: 't-1' });
    const out = await job.run();
    expect(out.failed).toBe(1);
    expect(events).toEqual([{ kind: 'audit_chain_check_failed', detail: { tenant: 't-1' } }]);
  });

  it('a failing alarm channel does not stop the job', async () => {
    const job = new AuditChainCheck(
      { listTenantIds: async () => ['t-1', 't-2'] }, { forTenant: async (_t, w) => w() },
      { async verify(t: string) { return (t === 't-1' ? bad : ok(1)) as never; } },
      { emit: () => { throw new Error('alarm down'); } },
    );
    expect(await job.run()).toMatchObject({ tenants: 2, checked: 1, broken: [{ tenantId: 't-1' }] });
  });
});
