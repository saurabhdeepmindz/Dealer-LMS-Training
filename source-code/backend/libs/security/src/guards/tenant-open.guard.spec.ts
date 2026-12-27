/**
 * @file    tenant-open.guard.spec.ts
 * @module  Security
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a request for a tenant that is open goes on; a tenant that is only created or configured is open to its set-up
 * administrators and the platform operators; a suspended or offboarded tenant is refused for everybody, its sessions end and the
 * refusal is written; a check that breaks refuses.
 */
import { describe, expect, it } from 'vitest';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import { CheckFailedException } from '../errors/check-failed.exception.js';
import { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import { TenantOpenGuard } from './tenant-open.guard.js';

type Status = 'created' | 'configured' | 'open' | 'suspended' | 'offboarded' | null;
const caller = { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' };
const ctx = (request: Record<string, unknown>) => ({ switchToHttp: () => ({ getRequest: () => request }) }) as never;
const req = (extra: Record<string, unknown> = {}) => ({ method: 'GET', url: '/lessons?x=1', caller, ...extra });

function build(over: { status?: Status; rights?: string[]; publicRoutes?: string[]; tenant?: string | null; statusError?: boolean; endError?: boolean } = {}) {
  const log: string[] = [];
  const ended: unknown[] = [];
  const refusals: Array<{ what: string; actorId?: string; tenantId?: string }> = [];
  const guard = new TenantOpenGuard(
    { requireTenant: () => { if (over.tenant === null) throw new Error('no tenant'); return over.tenant ?? 't-1'; } },
    { statusOf: async (id: string) => { log.push(`status:${id}`); if (over.statusError) throw new Error('db down: password=hunter2'); return over.status === undefined ? 'open' : over.status; } },
    { isPublic: (m: string, p: string) => (over.publicRoutes ?? []).includes(`${m} ${p}`) },
    { resolve: async () => new Set(over.rights ?? []), has: (s: ReadonlySet<string>, p: string) => s.has(p) },
    { end: async (target: unknown, reason: string) => { if (over.endError) throw new Error('end failed'); ended.push({ target, reason }); return { revoked: 1, clearCookie: true }; } },
    { recordRefusal: async (e: { what: string; actorId?: string; tenantId?: string }) => { refusals.push(e); return {}; } },
    new FailClosedRunner({ emit() {} }, { timeoutMs: 200 }),
  );
  return { guard, log, ended, refusals };
}

describe('TenantOpenGuard.canActivate', () => {
  it('lets a request for an open tenant go on, and reads the tenant from the context only', async () => {
    const { guard, log } = build({ status: 'open' });
    await expect(guard.canActivate(ctx(req({ body: { tenantId: 't-9' }, query: { tenantId: 't-9' } })))).resolves.toBe(true);
    expect(log).toEqual(['status:t-1']);
  });

  it('skips a public route without any lookup', async () => {
    const { guard, log } = build({ publicRoutes: ['GET /health'], status: 'suspended' });
    await expect(guard.canActivate(ctx({ method: 'GET', url: '/health?probe=1' }))).resolves.toBe(true);
    expect(log).toEqual([]);
  });

  it.each(['created', 'configured'] as const)('with a %s tenant, lets in a caller holding tenant.setup or platform.operate and refuses the rest', async (status) => {
    for (const right of ['tenant.setup', 'platform.operate']) {
      await expect(build({ status, rights: [right] }).guard.canActivate(ctx(req()))).resolves.toBe(true);
    }
    const { guard, refusals, ended } = build({ status, rights: ['lessons.read'] });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
    expect(ended).toHaveLength(0);
  });

  it.each(['suspended', 'offboarded'] as const)('refuses every caller of a %s tenant, even one holding the set-up rights, ends the sessions and writes the refusal', async (status) => {
    const { guard, ended, refusals } = build({ status, rights: ['tenant.setup', 'platform.operate'] });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(ended).toEqual([{ target: { tenantId: 't-1', ownerId: 'u-1' }, reason: 'administrator' }]);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]).toMatchObject({ actorId: 'u-1', tenantId: 't-1' });
    expect(refusals[0]?.what).toContain(status);
  });

  it('refuses an unknown tenant (status null) like a closed one', async () => {
    const { guard } = build({ status: null });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('refuses when there is no caller on the request or no tenant in the context (fail closed)', async () => {
    await expect(build().guard.canActivate(ctx({ method: 'GET', url: '/x' }))).rejects.toBeInstanceOf(CheckFailedException);
    await expect(build({ tenant: null }).guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('refuses when the tenant of the caller is not the tenant of the context', async () => {
    const { guard } = build({ tenant: 't-2' });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('fails closed when the status cannot be read: refused, never allowed, and the error is not shown', async () => {
    const { guard } = build({ statusError: true });
    const err = await guard.canActivate(ctx(req())).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(CheckFailedException);
    expect(JSON.stringify((err as CheckFailedException).toBody('r'))).not.toContain('hunter2');
  });

  it('still refuses when ending the sessions fails (the refusal does not depend on it)', async () => {
    const { guard, refusals } = build({ status: 'suspended', endError: true });
    await expect(guard.canActivate(ctx(req()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
  });

  it('gives the standard message and shows nothing of the tenant status in the answer', async () => {
    const { guard } = build({ status: 'offboarded' });
    const err = (await guard.canActivate(ctx(req())).catch((e: unknown) => e)) as AccessDeniedException;
    expect(JSON.stringify(err.toBody('r'))).not.toMatch(/offboarded|suspended|tenant/i);
  });
});
