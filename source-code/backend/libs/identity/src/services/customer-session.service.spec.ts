/**
 * @file    customer-session.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-05
 * @tc      TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a customer session is a new one every time with the customer audience and cookie flags; an ended session is revoked, off the active list and audited; a staff token does not open a customer route.
 */
import { describe, expect, it } from 'vitest';
import { AccessTokenService, SessionEnd } from '@libs/core';
import { SessionCookieWriter } from '@libs/security';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import { SessionService } from './session.service.js';
import { CustomerSessionService } from './customer-session.service.js';

const START = Date.parse('2027-01-10T10:00:00.000Z');
const limits = { idleSeconds: 900, absoluteSeconds: 28800 };

function setup() {
  const repo = new InMemorySessionRepository();
  const audit: { actorId: string; what: string }[] = [];
  const logs: string[] = [];
  const ender = new SessionEnd(repo, { async record(e) { audit.push(e); } }, { run: (work) => work() });
  let n = 0;
  const refresh = { async create() { n += 1; return { value: `refresh-value-${n}`, stored: String(n).padStart(64, '0') }; } };
  const tokens = new AccessTokenService({ async getKey() { return Buffer.alloc(32, 7); } }, () => START, { accessTokenSeconds: 900 });
  const sessions = new SessionService(repo, refresh, tokens, ender, () => START, limits);
  const flags = { secure: true, httpOnly: true, sameSite: 'strict' as const };
  const service = new CustomerSessionService({
    sessions, ender, accessCookie: new SessionCookieWriter(flags, { name: 'cust_access' }), refreshCookie: new SessionCookieWriter(flags, { name: 'cust_refresh' }),
    settings: { async read() { return { idleSeconds: 900, noticeSeconds: 60 }; } }, log: (l) => logs.push(l),
  });
  const res = () => { const h = new Map<string, unknown>(); return { getHeader: (k: string) => h.get(k), setHeader: (k: string, v: unknown) => { h.set(k, v); }, h }; };
  return { repo, audit, logs, service, tokens, res };
}
const input = { tenantId: 't-1', customerId: 'cu-1' };

describe('CustomerSessionService.start', () => {
  it('issues a session owned by the customer, answers the idle and notice seconds of the tenant', async () => {
    const { service, repo, res } = setup();
    const out = await service.start({ ...input, res: res() });
    expect(out).toMatchObject({ idleSeconds: 900, noticeSeconds: 60 });
    const s = await repo.findById('t-1', out.sessionId);
    expect(s?.owner_id).toBe('cu-1');
    expect(s?.status).toBe('active');
  });

  it('gives an access token for the customer audience: the customer audience opens it, the staff audience refuses it', async () => {
    const { service, tokens, res } = setup();
    const r = res();
    await service.start({ ...input, res: r });
    const cookies = r.h.get('Set-Cookie') as string[];
    const access = /cust_access=([^;]+)/.exec(cookies.join('\n'))![1]!;
    await expect(tokens.verify(access, 'customer-api')).resolves.toMatchObject({ userId: 'cu-1', tenantId: 't-1' });
    await expect(tokens.verify(access, 'staff-api')).rejects.toThrow();
  });

  it('writes both values as http-only, secure, same-site cookies', async () => {
    const { service, res } = setup();
    const r = res();
    await service.start({ ...input, res: r });
    const cookies = r.h.get('Set-Cookie') as string[];
    expect(cookies).toHaveLength(2);
    for (const c of cookies) expect(c).toMatch(/HttpOnly/), expect(c).toMatch(/Secure/), expect(c).toMatch(/SameSite=Strict/);
    expect(cookies.some((c) => c.startsWith('cust_refresh=refresh-value-1;'))).toBe(true);
  });

  it('a new session and a new value every time; naming the earlier family ends it', async () => {
    const { service, repo, res } = setup();
    const a = await service.start({ ...input, res: res() });
    const r2 = res();
    const b = await service.start({ ...input, replacesFamilyId: a.familyId, res: r2 });
    expect(b.sessionId).not.toBe(a.sessionId);
    expect(b.familyId).not.toBe(a.familyId);
    expect((await repo.findById('t-1', a.sessionId))?.status).not.toBe('active');
    expect((r2.h.get('Set-Cookie') as string[]).some((c) => c.includes('refresh-value-2'))).toBe(true);
  });

  it('refuses a missing tenant or customer, and a log line holds no id', async () => {
    const { service, logs, res } = setup();
    await expect(service.start({ tenantId: '', customerId: 'cu-1', res: res() })).rejects.toThrow(/needed/);
    await expect(service.start({ tenantId: 't-1', customerId: ' ', res: res() })).rejects.toThrow(/needed/);
    await service.start({ ...input, res: res() });
    expect(logs.join(' ')).not.toMatch(/cu-1|t-1/);
  });
});

describe('CustomerSessionService.end', () => {
  it('revokes the session, takes it off the active list, audits it once and clears both cookies', async () => {
    const { service, repo, audit, res } = setup();
    const a = await service.start({ ...input, res: res() });
    const r = res();
    const out = await service.end({ tenantId: 't-1', familyId: a.familyId, reason: 'exit', actorId: 'cu-1', res: r });
    expect(out.revoked).toBe(1);
    expect(await repo.listActive('t-1', 'cu-1')).toHaveLength(0);
    expect(audit).toHaveLength(1);
    expect(audit[0]!.what).toMatch(/sign-out/);
    const cookies = (r.h.get('Set-Cookie') as string[]).join('\n');
    expect(cookies).toMatch(/cust_access=; Max-Age=0/);
    expect(cookies).toMatch(/cust_refresh=; Max-Age=0/);
  });

  it('maps idle, longest time and administrator to the shared reasons; an owner target ends all sessions of the customer', async () => {
    const { service, repo, audit, res } = setup();
    await service.start({ ...input, res: res() });
    await service.start({ ...input, res: res() });
    expect((await service.end({ tenantId: 't-1', ownerId: 'cu-1', reason: 'administrator' })).revoked).toBe(2);
    expect(await repo.listActive('t-1', 'cu-1')).toHaveLength(0);
    expect(audit[0]!.what).toMatch(/administrator/);
    for (const reason of ['idle', 'longest-time'] as const) {
      const s = await service.start({ ...input, res: res() });
      await service.end({ tenantId: 't-1', familyId: s.familyId, reason });
    }
    expect(audit.map((a) => a.what).join(' ')).toMatch(/idle-timeout/);
    expect(audit.map((a) => a.what).join(' ')).toMatch(/absolute-timeout/);
  });

  it('ending a session twice revokes nothing the second time and a log line holds no name, number or id', async () => {
    const { service, logs, res } = setup();
    const a = await service.start({ ...input, res: res() });
    await service.end({ tenantId: 't-1', familyId: a.familyId, reason: 'exit' });
    expect((await service.end({ tenantId: 't-1', familyId: a.familyId, reason: 'exit' })).revoked).toBe(0);
    expect(logs.join(' ')).not.toMatch(/cu-1|t-1|9876/);
  });

  it('refuses a reason that is not on the list and a target with no tenant, family or owner', async () => {
    const { service } = setup();
    await expect(service.end({ tenantId: 't-1', familyId: 'f', reason: 'because' as never })).rejects.toThrow(/reason/);
    await expect(service.end({ tenantId: '', familyId: 'f', reason: 'exit' })).rejects.toThrow(/needed/);
    await expect(service.end({ tenantId: 't-1', reason: 'exit' })).rejects.toThrow(/needed/);
  });
});
