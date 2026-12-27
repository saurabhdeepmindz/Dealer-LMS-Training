/**
 * @file    one-time-code.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-04
 * @tc      TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a code request stores only the hash, queues one text message with the code and number encrypted, replaces older codes, is limited per number with the same refusal for any number, and writes nothing when a step fails.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { InMemoryOutboxEntryRepository, OutboxWriter, TenantContext } from '@libs/database';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { RateLimiter } from '@libs/security';
import { CodeAttemptsPolicy } from '../policies/code-attempts.policy.js';
import { InMemoryOneTimeCodeRepository } from '../repositories/one-time-code/in-memory.fakes.js';
import { InMemoryRegistrationRepository } from '../repositories/registration/in-memory.fakes.js';
import { MobileMasker } from './mobile-masker.service.js';
import { OneTimeCodeHasher } from './one-time-code-hasher.service.js';
import { OneTimeCodeService, SEND_CODE_EFFECT } from './one-time-code.service.js';
import { RegistrationHandle } from './registration-handle.service.js';

const T1 = '11111111-2222-3333-4444-555555555555';
const NOW = Date.parse('2027-01-10T10:00:00.000Z');
const keys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

async function setup(over: { configured?: boolean; failAudit?: boolean } = {}) {
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys), new HmacSigner(keys));
  const cipher = new FieldCipher(keys);
  const registrations = new InMemoryRegistrationRepository();
  const codes = new InMemoryOneTimeCodeRepository();
  const outboxRepo = new InMemoryOutboxEntryRepository();
  const cache = new MemoryCache();
  const tenant = new TenantContext();
  const audit: Record<string, unknown>[] = [];
  const events: string[] = [];
  let n = 0;
  const clock = { t: NOW };
  const connector = { configured: over.configured ?? true, async isConfigured() { return this.configured; } };
  const service = new OneTimeCodeService({
    handles, registrations, connector, cipher, codes, tenant, masker: new MobileMasker(), random: new SecureRandom(),
    attempts: new CodeAttemptsPolicy({ settings: { resendWaitSeconds: 30, requestsPerHour: 5, maxTries: 5, lockSeconds: 900 }, limiter: new RateLimiter(cache), codes, now: () => clock.t }),
    hasher: new OneTimeCodeHasher(new HmacSigner(keys)), outbox: new OutboxWriter(outboxRepo, tenant, () => clock.t, () => `ob-${(n += 1)}`),
    tx: { run: async (work) => { try { const r = await work({ query: async () => ({ rows: [], rowCount: 0 }) } as never); outboxRepo.commit(); return r; } catch (e) { outboxRepo.discard(); throw e; } } },
    audit: { record: async (e: never) => { if (over.failAudit) throw new Error('audit store down'); audit.push(e); return {} as never; } },
    events: { emit: (k: string) => { events.push(k); } }, settings: { codeLength: 6, lifeSeconds: 300, resendWaitSeconds: 30 }, now: () => clock.t, newId: () => `oc-${(n += 1)}`,
  });
  const register = async (mobile = '9876543210', status: 'new' | 'used' = 'new') => {
    const issued = await handles.issue(T1);
    await registrations.insert(T1, { id: `rg-${(n += 1)}`, tenant_id: T1, handle_hash: issued.hash, dealer_id: 'd1', device_kind: 'phone', language: 'hi', name_encrypted: await cipher.encrypt('Asha Verma', 'customer.name'), mobile_encrypted: await cipher.encrypt(mobile, 'customer.mobile'), mobile_hash: `mh-${mobile}`, customer_id: null, status, created_at: new Date(NOW).toISOString() });
    return issued.handle;
  };
  const waitOver = () => { for (const k of [...cache.counts.keys()]) cache.counts.delete(k); };
  return { service, register, codes, outboxRepo, audit, events, connector, clock, cache, cipher, waitOver };
}
const refusedWith = async (p: Promise<unknown>) => (await p.catch((e: unknown) => e)) as { status: number; code: string; fields?: { field: string }[]; retryAfterSeconds?: number; headers?: Record<string, string> };

describe('OneTimeCodeService.request: a good request', () => {
  it('J01 answers the wait and the masked number, and nothing else', async () => {
    const s = await setup();
    const out = await s.service.request({ registrationId: await s.register('9876543210') });
    expect(out).toEqual({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX3210' });
  });

  it('J02 stores only the keyed hash of the code, with the life of 5 minutes, and queues one sms.send-code entry', async () => {
    const s = await setup();
    await s.service.request({ registrationId: await s.register() });
    expect(s.codes.rows).toHaveLength(1);
    const row = s.codes.rows[0]!;
    expect(row).toMatchObject({ status: 'issued', tries: 0, locked_until: null });
    expect(row.code_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(Date.parse(row.expires_at) - Date.parse(row.issued_at)).toBe(300_000);
    const entries = [...s.outboxRepo.entries.values()];
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ effect: SEND_CODE_EFFECT, tenant_id: T1, status: 'new' });
    const payload = entries[0]!.payload as { codeRecordId: string; codeEncrypted: string; mobileEncrypted: string; language: string };
    expect(payload.codeRecordId).toBe(row.id);
    expect(payload.language).toBe('hi');
    const code = await s.cipher.decrypt(payload.codeEncrypted, 'otc.code');
    expect(code).toMatch(/^[0-9]{6}$/);
    expect(row.code_hash).not.toContain(code);
    expect(await s.cipher.decrypt(payload.mobileEncrypted, 'customer.mobile')).toBe('9876543210');
    expect(JSON.stringify([...s.outboxRepo.entries.values()])).not.toMatch(new RegExp(`${code}|9876543210`));
    expect(JSON.stringify(s.codes.rows)).not.toContain(code);
  });

  it('J03 a new request replaces the older code of the registration', async () => {
    const s = await setup();
    const handle = await s.register();
    await s.service.request({ registrationId: handle });
    s.waitOver();
    await s.service.request({ registrationId: handle });
    expect(s.codes.rows.map((c) => c.status)).toEqual(['superseded', 'issued']);
    expect([...s.outboxRepo.entries.values()]).toHaveLength(2);
  });

  it('audits the request with the masked number, never the full number or the code', async () => {
    const s = await setup();
    await s.service.request({ registrationId: await s.register('9876543210') });
    expect(s.audit).toHaveLength(1);
    expect(s.audit[0]).toMatchObject({ kind: 'action', result: 'applied', tenantId: T1, actorId: '******3210' });
    expect(JSON.stringify(s.audit.map((e) => [e.actorId, e.what]))).not.toMatch(/9876543210|Asha|[0-9]{6}/);
  });
});

describe('OneTimeCodeService.request: refusals', () => {
  it('J04 an unknown, changed, used-up or empty registration id gives 409 CONFLICT and queues nothing', async () => {
    const s = await setup();
    const used = await s.register('9000000001', 'used');
    const good = await s.register('9000000002');
    const [t, v, sig] = good.split('.');
    for (const bad of ['', 'x', 'a.b.c', `${t}.${v}.${'0'.repeat(64)}`, `${t}.other.${sig}`, used, undefined as never]) {
      expect(await refusedWith(s.service.request({ registrationId: bad })), String(bad)).toMatchObject({ status: 409, code: 'CONFLICT' });
    }
    expect(s.codes.rows).toHaveLength(0);
    expect(s.outboxRepo.entries.size).toBe(0);
  });

  it('without a working text message connector it gives 503, raises a security event and stores nothing', async () => {
    const s = await setup({ configured: false });
    const e = await refusedWith(s.service.request({ registrationId: await s.register() }));
    expect(e).toMatchObject({ status: 503, code: 'CONNECTOR_NOT_CONFIGURED' });
    expect(s.events).toEqual(['connector_not_configured']);
    expect(s.codes.rows).toHaveLength(0);
    expect(s.outboxRepo.entries.size).toBe(0);
  });

  it('S01 a second request inside the wait is refused with CODE_RATE_LIMITED and the wait left; no second code is made', async () => {
    const s = await setup();
    const handle = await s.register();
    await s.service.request({ registrationId: handle });
    const e = await refusedWith(s.service.request({ registrationId: handle }));
    expect(e).toMatchObject({ status: 429, code: 'CODE_RATE_LIMITED' });
    expect(e.retryAfterSeconds).toBeGreaterThan(0);
    expect(e.headers?.['Retry-After']).toBe(String(e.retryAfterSeconds));
    expect(s.codes.rows).toHaveLength(1);
  });

  it('S01 the sixth request in an hour is refused even when each wait is over', async () => {
    const s = await setup();
    const handle = await s.register();
    const mark = () => { for (const k of [...s.cache.counts.keys()]) if (k.includes('rl:otc-wait')) s.cache.counts.delete(k); };
    for (let i = 0; i < 5; i += 1) { mark(); await s.service.request({ registrationId: handle }); }
    mark();
    expect(await refusedWith(s.service.request({ registrationId: handle }))).toMatchObject({ status: 429, code: 'CODE_RATE_LIMITED' });
    expect(s.codes.rows).toHaveLength(5);
  });

  it('S01 the refusal body is the same for a number with an account and a number with none', async () => {
    const s = await setup();
    const a = await s.register('9111111111');
    const b = await s.register('9222222222');
    await s.service.request({ registrationId: a });
    await s.service.request({ registrationId: b });
    const ea = await refusedWith(s.service.request({ registrationId: a }));
    const eb = await refusedWith(s.service.request({ registrationId: b }));
    const strip = (e: unknown) => JSON.stringify({ ...(e as object), retryAfterSeconds: 0, headers: 0, cause: 0 });
    expect(strip(ea)).toBe(strip(eb));
  });

  it('when a step of the transaction fails the queued message is dropped, so no message is sent for a code that was not kept', async () => {
    const s = await setup({ failAudit: true });
    await expect(s.service.request({ registrationId: await s.register() })).rejects.toThrow(/audit store down/);
    expect(s.outboxRepo.entries.size).toBe(0);
  });
});
