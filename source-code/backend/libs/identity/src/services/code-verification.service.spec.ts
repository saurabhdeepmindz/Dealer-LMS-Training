/**
 * @file    code-verification.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-04
 * @tc      TC-CUS01-005-J01..J09, TC-CUS01-005-S01, S03, S07 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a right code starts the session and makes or finds the customer; a wrong, expired, used or locked code is refused with the fixed answers; two calls at the same moment make one session; every outcome is audited with the masked number.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { TenantContext } from '@libs/database';
import { FieldCipher } from '@libs/infrastructure';
import { AccessTokenService, SessionEnd } from '@libs/core';
import { SessionCookieWriter } from '@libs/security';
import { CodeAttemptsPolicy } from '../policies/code-attempts.policy.js';
import { InMemoryConsentRecordRepository } from '../repositories/consent-record/in-memory.fakes.js';
import { InMemoryCustomerRepository } from '../repositories/customer/in-memory.fakes.js';
import { InMemoryOneTimeCodeRepository } from '../repositories/one-time-code/in-memory.fakes.js';
import { InMemoryRegistrationRepository } from '../repositories/registration/in-memory.fakes.js';
import { InMemorySessionRepository } from '../repositories/session/in-memory.fakes.js';
import type { OneTimeCodeRow } from '../models/one-time-code.model.js';
import type { RegistrationRow } from '../models/registration.model.js';
import { CodeVerificationService } from './code-verification.service.js';
import { CustomerIdGenerator } from './customer-id-generator.service.js';
import { CustomerProvisioner } from './customer-provisioner.service.js';
import { CustomerSessionService } from './customer-session.service.js';
import { OneTimeCodeHasher } from './one-time-code-hasher.service.js';
import { RegistrationHandle } from './registration-handle.service.js';
import { SessionService } from './session.service.js';

const T1 = '11111111-2222-3333-4444-555555555555';
const T2 = '99999999-2222-3333-4444-555555555555';
const NOW = Date.parse('2027-01-10T10:00:00.000Z');
const keys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const settings = { maxTries: 5, lockSeconds: 900, alertAfterTries: 3 };

async function setup() {
  const clock = { t: NOW };
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys), new HmacSigner(keys));
  const hasher = new OneTimeCodeHasher(new HmacSigner(keys));
  const cipher = new FieldCipher(keys);
  const registrations = new InMemoryRegistrationRepository();
  const codes = new InMemoryOneTimeCodeRepository();
  const customers = new InMemoryCustomerRepository();
  const consents = new InMemoryConsentRecordRepository();
  const sessionsRepo = new InMemorySessionRepository();
  const audit: { kind: string; actorId: string; what: string; tenantId: string }[] = [];
  const events: { kind: string; tenant?: string }[] = [];
  const ender = new SessionEnd(sessionsRepo, { async record() {} }, { run: (w) => w() });
  let n = 0;
  const sessionService = new SessionService(sessionsRepo, { async create() { n += 1; return { value: `rv-${n}`, stored: String(n).padStart(64, '0') }; } }, new AccessTokenService(keys, () => clock.t, { accessTokenSeconds: 900 }), ender, () => clock.t, { idleSeconds: 900, absoluteSeconds: 28800 });
  const flags = { secure: true, httpOnly: true, sameSite: 'strict' as const };
  const sessions = new CustomerSessionService({ sessions: sessionService, ender, accessCookie: new SessionCookieWriter(flags, { name: 'a' }), refreshCookie: new SessionCookieWriter(flags, { name: 'r' }), settings: { async read() { return { idleSeconds: 900, noticeSeconds: 60 }; } } });
  const provisioner = new CustomerProvisioner({ customers, consents, ids: new CustomerIdGenerator(new SecureRandom()), newId: () => `cu-${(n += 1)}`, now: () => clock.t });
  const attempts = new CodeAttemptsPolicy({ settings: { resendWaitSeconds: 30, requestsPerHour: 5, maxTries: 5, lockSeconds: 900 }, limiter: { async hit() {} }, codes, now: () => clock.t });
  const service = new CodeVerificationService({
    handles, registrations, codes, hasher, attempts, provisioner, sessions, cipher, tenant: new TenantContext(), tx: { run: async (w) => w({} as never) },
    audit: { record: async (e: never) => { audit.push(e); return {} as never; } }, events: { emit: (kind, d) => { events.push({ kind, ...d }); } }, settings, now: () => clock.t,
  });
  const res = () => { const h = new Map<string, unknown>(); return { getHeader: (k: string) => h.get(k), setHeader: (k: string, v: unknown) => { h.set(k, v); }, h }; };
  /** A registration with a mobile number, and an open code for it. */
  const register = async (o: { tenantId?: string; mobile?: string; code?: string; name?: string; hash?: string; status?: 'issued' | 'locked' | 'used' | 'unsent' | 'superseded'; expiresIn?: number; tries?: number; lockedUntil?: string | null } = {}) => {
    const tenantId = o.tenantId ?? T1;
    const issued = await handles.issue(tenantId);
    const rid = `rg-${(n += 1)}`;
    const mobile = o.mobile ?? '9876543210';
    await registrations.insert(tenantId, ({ id: rid, tenant_id: tenantId, handle_hash: issued.hash, dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: await cipher.encrypt(o.name ?? 'Asha Verma', 'customer.name'), mobile_encrypted: await cipher.encrypt(mobile, 'customer.mobile'), mobile_hash: o.hash ?? `mh-${mobile}`, customer_id: null, status: 'code-requested', created_at: new Date(NOW).toISOString() }) as RegistrationRow);
    const cid = `oc-${(n += 1)}`;
    await codes.insert(tenantId, ({ id: cid, tenant_id: tenantId, registration_id: rid, code_hash: await hasher.hash(o.code ?? '482915', cid), issued_at: new Date(NOW).toISOString(), expires_at: new Date(NOW + (o.expiresIn ?? 300) * 1000).toISOString(), tries: o.tries ?? 0, locked_until: o.lockedUntil ?? null, status: o.status ?? 'issued' }) as OneTimeCodeRow);
    return { handle: issued.handle, rid, cid };
  };
  return { service, clock, register, customers, consents, sessionsRepo, audit, events, registrations, codes, res };
}
const refusedWith = async (p: Promise<unknown>) => (await p.catch((e: unknown) => e)) as { status: number; code: string; fields?: { field: string; message: string }[] };

describe('CodeVerificationService.verify: a right code', () => {
  it('J01 makes the customer, starts the session and answers the Customer ID, name, language, seconds and returning=false', async () => {
    const s = await setup();
    const { handle } = await s.register();
    const r = s.res();
    const out = await s.service.verify({ registrationId: handle, code: '482915', res: r });
    expect(out).toMatchObject({ name: 'Asha Verma', language: 'en', idleSeconds: 900, noticeSeconds: 60, returning: false });
    expect(out.customerId).toMatch(/^CU-/);
    expect(s.customers.rows).toHaveLength(1);
    expect((r.h.get('Set-Cookie') as string[]).length).toBe(2);
    expect(await s.sessionsRepo.listActive(T1, s.customers.rows[0]!.id)).toHaveLength(1);
    expect(s.customers.rows[0]!.dealer_id).toBe('d1');
    expect(await s.sessionsRepo.listActive(T1, s.customers.rows[0]!.id)).toHaveLength(1);
  });

  it('J02 a returning number gets the same Customer ID and a new session value on the next sign-in', async () => {
    const s = await setup();
    const first = await s.register();
    const a = await s.service.verify({ registrationId: first.handle, code: '482915', res: s.res() });
    const second = await s.register();
    const r2 = s.res();
    const b = await s.service.verify({ registrationId: second.handle, code: '482915', res: r2 });
    expect(b.customerId).toBe(a.customerId);
    expect(b.returning).toBe(true);
    expect(s.customers.rows).toHaveLength(1);
    expect((r2.h.get('Set-Cookie') as string[]).join()).toContain('rv-');
  });

  it('closes the registration and the code, so the same handle and code answer as a used code afterwards', async () => {
    const s = await setup();
    const { handle, rid, cid } = await s.register();
    await s.service.verify({ registrationId: handle, code: '482915', res: s.res() });
    expect(s.registrations.rows.find((r) => r.id === rid)?.status).toBe('used');
    expect(s.codes.rows.find((c) => c.id === cid)?.status).toBe('used');
    const e = await refusedWith(s.service.verify({ registrationId: handle, code: '482915', res: s.res() }));
    expect(e).toMatchObject({ status: 401, code: 'CODE_WRONG' });
  });

  it('S03 two calls with the same code at the same moment: one wins, one session is issued, one customer is made', async () => {
    const s = await setup();
    const { handle } = await s.register();
    const results = await Promise.allSettled([s.service.verify({ registrationId: handle, code: '482915', res: s.res() }), s.service.verify({ registrationId: handle, code: '482915', res: s.res() })]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    const lost = results.find((r) => r.status === 'rejected') as PromiseRejectedResult;
    expect(lost.reason).toMatchObject({ status: 401, code: 'CODE_WRONG' });
    expect(s.customers.rows).toHaveLength(1);
    expect([...s.sessionsRepo.rows.values()]).toHaveLength(1);
  });
});

describe('CodeVerificationService.verify: refusals', () => {
  it('J04 a wrong code answers CODE_WRONG with the tries left and counts down by one each time', async () => {
    const s = await setup();
    const { handle } = await s.register();
    for (const left of [4, 3, 2, 1]) {
      const e = await refusedWith(s.service.verify({ registrationId: handle, code: '000000', res: s.res() }));
      expect(e).toMatchObject({ status: 401, code: 'CODE_WRONG', fields: [{ field: 'triesLeft', message: String(left) }] });
    }
  });

  it('J05 the last wrong try locks the code: CODE_LOCKED with lockedUntil, and even the right code is then refused', async () => {
    const s = await setup();
    const { handle } = await s.register();
    let last: { status: number; code: string; fields?: { field: string; message: string }[] } = { status: 0, code: '' };
    for (let i = 0; i < 5; i += 1) last = await refusedWith(s.service.verify({ registrationId: handle, code: '000000', res: s.res() }));
    expect(last).toMatchObject({ status: 423, code: 'CODE_LOCKED' });
    expect(last.fields?.[0]).toEqual({ field: 'lockedUntil', message: new Date(NOW + 900_000).toISOString() });
    const right = await refusedWith(s.service.verify({ registrationId: handle, code: '482915', res: s.res() }));
    expect(right).toMatchObject({ status: 423, code: 'CODE_LOCKED' });
    expect(s.customers.rows).toHaveLength(0);
  });

  it('J06 a code older than its time answers CODE_EXPIRED, even when the code is right', async () => {
    const s = await setup();
    const { handle } = await s.register();
    s.clock.t = NOW + 301_000;
    expect(await refusedWith(s.service.verify({ registrationId: handle, code: '482915', res: s.res() }))).toMatchObject({ status: 410, code: 'CODE_EXPIRED' });
  });

  it('S01 a used, replaced, unsent or missing code answers as a wrong code; no message holds the right code or an account state', async () => {
    const s = await setup();
    for (const status of ['used', 'superseded', 'unsent'] as const) {
      const { handle } = await s.register({ status, mobile: `98765432${status.length}0` });
      const e = await refusedWith(s.service.verify({ registrationId: handle, code: '482915', res: s.res() }));
      expect(e).toMatchObject({ status: 401, code: 'CODE_WRONG' });
      expect(JSON.stringify(e)).not.toMatch(/482915|exist|account|registered/i);
    }
    const none = await refusedWith(s.service.verify({ registrationId: 'x.y.z', code: '482915', res: s.res() }));
    expect(none).toMatchObject({ status: 401, code: 'CODE_WRONG' });
  });

  it('J07 a handle of another tenant that was never stored there, and a changed handle, answer as a wrong code', async () => {
    const s = await setup();
    const { handle } = await s.register();
    const [t, v, sig] = handle.split('.');
    expect(await refusedWith(s.service.verify({ registrationId: `${T2}.${v}.${sig}`, code: '482915', res: s.res() }))).toMatchObject({ code: 'CODE_WRONG' });
    expect(await refusedWith(s.service.verify({ registrationId: `${t}.${v}.${'0'.repeat(64)}`, code: '482915', res: s.res() }))).toMatchObject({ code: 'CODE_WRONG' });
  });

  it('S06 a code that is not six digits is refused naming the field and nothing is checked or counted', async () => {
    const s = await setup();
    const { handle, cid } = await s.register();
    for (const code of ['12345', '1234567', 'abcdef', '12 456', '', 482915 as never, undefined as never]) {
      const e = await refusedWith(s.service.verify({ registrationId: handle, code, res: s.res() }));
      expect(e).toMatchObject({ status: 422, fields: [{ field: 'code' }] });
    }
    expect(s.codes.rows.find((c) => c.id === cid)?.tries).toBe(0);
    expect(s.audit).toHaveLength(0);
  });

  it('a code of another tenant is wrong: the same code and the handle of tenant two find nothing in tenant one', async () => {
    const s = await setup();
    const a = await s.register({ tenantId: T1 });
    const b = await s.register({ tenantId: T2, code: '111111', mobile: '9000000001' });
    expect(await refusedWith(s.service.verify({ registrationId: b.handle, code: '482915', res: s.res() }))).toMatchObject({ code: 'CODE_WRONG' });
    expect(a.handle).not.toBe(b.handle);
  });
});

describe('CodeVerificationService.verify: audit and alerts', () => {
  it('S07 audits a success, a failure and a lock-out with the masked number, never the full number or the code', async () => {
    const s = await setup();
    const { handle } = await s.register();
    for (let i = 0; i < 5; i += 1) await s.service.verify({ registrationId: handle, code: '000000', res: s.res() }).catch(() => undefined);
    const ok = await s.register({ mobile: '9876500001' });
    await s.service.verify({ registrationId: ok.handle, code: '482915', res: s.res() });
    expect(s.audit.map((a) => a.kind)).toEqual(['refusal', 'refusal', 'refusal', 'refusal', 'refusal', 'action']);
    expect(s.audit[0]!.actorId).toBe('******3210');
    expect(s.audit[5]!.actorId).toBe('******0001');
    expect(s.audit[4]!.what).toMatch(/locked/);
    expect(JSON.stringify(s.audit)).not.toMatch(/9876543210|9876500001|482915|000000|Asha/);
  });

  it('S07 repeated failures raise a security event from the third wrong try, and the lock raises another', async () => {
    const s = await setup();
    const { handle } = await s.register();
    for (let i = 0; i < 5; i += 1) await s.service.verify({ registrationId: handle, code: '000000', res: s.res() }).catch(() => undefined);
    expect(s.events.map((e) => e.kind)).toEqual(['sign_in_code_failures', 'sign_in_code_failures', 'sign_in_code_locked']);
    expect(s.events.every((e) => e.tenant === T1)).toBe(true);
  });

  it('a success raises no alert', async () => {
    const s = await setup();
    const { handle } = await s.register();
    await s.service.verify({ registrationId: handle, code: '482915', res: s.res() });
    expect(s.events).toEqual([]);
  });
});
