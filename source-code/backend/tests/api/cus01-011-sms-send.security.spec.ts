/**
 * @file    cus01-011-sms-send.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-01
 * @tc      TC-CUS01-011-P01, TC-CUS01-011-P02, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform sends the one-time code by text message", run through the whole path: code request, outbox entry, worker pass with retries, send job, connector stand-in.
 */
import { describe, expect, it } from 'vitest';
import { OutboxProcessor } from '../../apps/background-worker/src/processors/outbox.processor.js';
import { HmacSigner, SecureRandom, TokenFactory } from '@libs/common';
import { InMemoryOutboxEntryRepository, OutboxWriter, TenantContext } from '@libs/database';
import { CodeAttemptsPolicy, InMemoryOneTimeCodeRepository, InMemoryRegistrationRepository, MobileMasker, OneTimeCodeHasher, OneTimeCodeService, RegistrationHandle } from '@libs/identity';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { AddressAllowList, CircuitBreaker, ConcurrencyCap, InMemoryTextMessage, OutboxDispatcher, OutsideCallClient, ProviderFailedException, RetryPolicy, SmsSendJob, SmsTemplate } from '@libs/messaging';
import type { TextMessagePort, TextMessageRequest, Transport } from '@libs/messaging';
import { RateLimiter } from '@libs/security';

const T1 = '11111111-2222-3333-4444-555555555555';
const NOW = new Date('2027-01-10T10:00:00.000Z');
const dataKeys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const PROVIDER_SECRET = 'sk_live_provider_secret_value_123';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

/** The whole path with stand-ins for the outside world only: the cache, the outbox store, the connector and the key service. */
async function build(port: TextMessagePort = new InMemoryTextMessage()) {
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), dataKeys), new HmacSigner(dataKeys));
  const cipher = new FieldCipher(dataKeys);
  const registrations = new InMemoryRegistrationRepository();
  const codes = new InMemoryOneTimeCodeRepository();
  const outboxRepo = new InMemoryOutboxEntryRepository();
  const tenant = new TenantContext();
  const audit: Record<string, unknown>[] = [];
  const events: { kind: string; detail?: { tenant?: string } }[] = [];
  const logs: string[] = [];
  const clock = { t: NOW.getTime() };
  let n = 0;
  const settings = { codeLength: 6, lifeSeconds: 300, resendWaitSeconds: 30, maxTries: 5, requestsPerHour: 5, lockSeconds: 900 };
  const configured = new Set<string>();
  const connector = { isConfigured: async (t: string) => configured.has(t) };
  const request = new OneTimeCodeService({
    handles, registrations, connector, cipher, codes, tenant, masker: new MobileMasker(), random: new SecureRandom(),
    attempts: new CodeAttemptsPolicy({ settings, limiter: new RateLimiter(new MemoryCache()), codes, now: () => clock.t }),
    hasher: new OneTimeCodeHasher(new HmacSigner(dataKeys)), outbox: new OutboxWriter(outboxRepo, tenant, () => clock.t, () => `ob-${(n += 1)}`),
    tx: { run: async (work) => { try { const r = await work({ query: async () => ({ rows: [], rowCount: 0 }) } as never); outboxRepo.commit(); return r; } catch (e) { outboxRepo.discard(); throw e; } } },
    audit: { record: async (e: never) => { audit.push(e); return {} as never; } }, events: { emit: (kind: string, detail?: { tenant?: string }) => { events.push({ kind, detail }); } },
    settings, now: () => clock.t, newId: () => `oc-${(n += 1)}`,
  });
  const dispatcher = new OutboxDispatcher();
  new SmsSendJob({
    cipher, template: new SmsTemplate(), port, codes, events: { emit: (kind: string, detail?: { tenant?: string }) => { events.push({ kind, detail }); } },
    logger: { error: (m: string, c?: unknown) => { logs.push(m + JSON.stringify(c ?? {})); } }, settings: { programmeName: 'Dealer Academy', lifeMinutes: 5 },
  }).register(dispatcher);
  const processor = new OutboxProcessor({
    repository: outboxRepo, dispatcher, retry: new RetryPolicy({ maxAttempts: 3, baseDelayMs: 1000, maxDelayMs: 8000 }),
    events: { emit: (kind: string, detail?: { tenant?: string }) => { events.push({ kind, detail }); } }, batchSize: 10, leaseSeconds: 60, now: () => new Date(clock.t),
  });
  const register = async (mobile = '9876543210') => {
    const issued = await handles.issue(T1);
    await registrations.insert(T1, { id: `rg-${(n += 1)}`, tenant_id: T1, handle_hash: issued.hash, dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: await cipher.encrypt('Asha Verma', 'customer.name'), mobile_encrypted: await cipher.encrypt(mobile, 'customer.mobile'), mobile_hash: `mh-${mobile}`, customer_id: null, status: 'new', created_at: NOW.toISOString() });
    return issued.handle;
  };
  /** One worker pass, ten seconds later than the last, so every retry wait has passed. */
  const pass = async () => { clock.t += 10_000; return processor.run(); };
  return { request, register, pass, outboxRepo, codes, events, logs, audit, cipher, configured, clock };
}

describe('US-CUS01-011 security tests', () => {
  /**
   * @tc TC-CUS01-011-S01
   * @ac AC-US-CUS01-011-04
   * @owasp AC-SEC-CUS-02-06
   * Given the text message provider is slow or fails, when the code is sent, then the call times out, is retried within the stated limit and the failure does not expose provider details to the customer.
   */
  it('TC-CUS01-011-S01 the provider call times out, is retried within the limit and shows no provider detail to the customer', async () => {
    const calls: string[] = [];
    const slow: Transport = (call) => { calls.push(call.url); return new Promise((_, reject) => { call.signal.addEventListener('abort', () => reject(new Error(`ECONNRESET 10.1.2.3 ${PROVIDER_SECRET}`))); }); };
    const sleeps: number[] = [];
    const client = new OutsideCallClient({
      allowList: new AddressAllowList({ sms: 'https://sms.example.test/v1' }), breaker: new CircuitBreaker({ failureThreshold: 10, openSeconds: 30 }), cap: new ConcurrencyCap({ maxConcurrent: 5 }),
      retry: new RetryPolicy({ maxAttempts: 3, baseDelayMs: 100, maxDelayMs: 1000 }), transport: slow, timeoutMs: 20, sleep: async (ms) => { sleeps.push(ms); },
    });
    const adapter: TextMessagePort = { isConfigured: async () => true, send: async (m: TextMessageRequest) => { await client.call('sms', { method: 'POST', path: '/send', body: { to: m.to, text: m.text } }); return { reference: 'r' }; } };
    const s = await build(adapter);
    s.configured.add(T1);
    const out = await s.request.request({ registrationId: await s.register() });
    expect(out).toEqual({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX3210' });
    const run = await s.pass();
    expect(run).toMatchObject({ claimed: 1, retried: 1 });
    expect(calls).toHaveLength(3);
    expect(sleeps).toEqual([100, 200]);
    const everything = JSON.stringify([out, s.logs, s.events, s.audit.map((a) => [a.actorId, a.what]), [...s.outboxRepo.entries.values()].map((e) => [e.status, e.attempts])]);
    expect(everything).not.toMatch(/ECONNRESET|10\.1\.2\.3|sk_live|sms\.example/);
    const e = new ProviderFailedException(new Error(`ECONNRESET ${PROVIDER_SECRET}`));
    expect(JSON.stringify(e.toBody('r-1'))).not.toMatch(/ECONNRESET|sk_live/);
    expect(e.status).toBe(502);
  });

  /**
   * @tc TC-CUS01-011-S02
   * @ac AC-US-CUS01-011-05
   * @owasp AC-SEC-CUS-01-X-01
   * Given the connector settings and keys, when they are read, then they are held in the secret service and never appear in the repository, logs or responses.
   */
  it('TC-CUS01-011-S02 connector settings and keys are held in the secret service and never in the repository, logs or responses', async () => {
    const asked: string[] = [];
    const secretService = { async getKey(name: string): Promise<string> { asked.push(name); return PROVIDER_SECRET; } };
    const used: string[] = [];
    const adapter: TextMessagePort = {
      isConfigured: async () => true,
      send: async () => {
        const key = await secretService.getKey('sms-connector-key');
        used.push(key.slice(0, 3));
        throw new Error(`provider refused key ${key}`);
      },
    };
    const logged: string[] = [];
    const orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
    for (const k of ['log', 'warn', 'error', 'info'] as const) console[k] = (...a: unknown[]) => { logged.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ')); };
    const s = await build(adapter);
    s.configured.add(T1);
    let answer: unknown;
    try {
      answer = await s.request.request({ registrationId: await s.register() });
      for (let i = 0; i < 3; i += 1) await s.pass();
    } finally {
      Object.assign(console, orig);
    }
    expect(asked.length).toBeGreaterThan(0);
    expect(new Set(asked)).toEqual(new Set(['sms-connector-key']));
    expect(used.length).toBeGreaterThan(0);
    const stored = JSON.stringify([[...s.outboxRepo.entries.values()], s.codes.rows]);
    for (const [where, value] of Object.entries({ stored, answer: JSON.stringify(answer), logs: s.logs.join(' '), console: logged.join(' '), events: JSON.stringify(s.events), audit: JSON.stringify(s.audit) })) expect(value, where).not.toContain(PROVIDER_SECRET);
    const jobSource = (await import('node:fs')).readFileSync(new URL('../../libs/messaging/src/services/sms-send-job.service.ts', import.meta.url), 'utf8');
    expect(jobSource).not.toMatch(/apiKey|api_key|secretKey|getKey|process\.env/i);
  });

  /**
   * @tc TC-CUS01-011-S03
   * @ac AC-US-CUS01-011-06
   * @owasp AC-SEC-CUS-01-X-04
   * Given a step fails after the code record was written, when the send job runs, then the writes are undone or the job is retried so that no code exists that was never sent.
   */
  it('TC-CUS01-011-S03 if a step fails after the code record is written, the job is retried or the code is withdrawn so that no code exists that was never sent', async () => {
    const port = new InMemoryTextMessage();
    const s = await build(port);
    s.configured.add(T1);
    port.seed({ tenantId: T1, configured: true });
    const handle = await s.register();
    await s.request.request({ registrationId: handle });
    port.failNext(1);
    expect(await s.pass()).toMatchObject({ retried: 1, gaveUp: 0 });
    expect(await s.pass()).toMatchObject({ done: 1 });
    expect(port.sent).toHaveLength(1);
    const code = /is ([0-9]{6})\./.exec(port.sent[0]!.text)![1]!;
    const row = s.codes.rows[0]!;
    expect(await new OneTimeCodeHasher(new HmacSigner(dataKeys)).matches(code, row.id, row.code_hash)).toBe(true);
    expect(row.status).toBe('issued');

    // A second request whose message can never be sent: three failed tries, then the code is withdrawn and the alarm is raised.
    for (const k of [...(new MemoryCache().counts.keys())]) void k;
    const other = await build(port);
    other.configured.add(T1);
    await other.request.request({ registrationId: await other.register('9123456780') });
    port.failNext(3);
    expect(await other.pass()).toMatchObject({ retried: 1 });
    expect(await other.pass()).toMatchObject({ retried: 1 });
    expect(await other.pass()).toMatchObject({ gaveUp: 1 });
    expect(other.codes.rows[0]!.status).toBe('unsent');
    const entry = [...other.outboxRepo.entries.values()][0]!;
    expect([entry.status, entry.attempts]).toEqual(['failed', 3]);
    expect(other.events.map((e) => e.kind)).toEqual(expect.arrayContaining(['outbox_gave_up', 'sms_send_dead_letter']));
    expect(other.events.every((e) => e.detail?.tenant === T1)).toBe(true);
    expect(port.sent).toHaveLength(1);
  });
});

describe('US-CUS01-011 pack: the cases of the story', () => {
  it('P01 when the provider fails three times the entry is given up, the alarm is raised and the code is withdrawn', async () => {
    const port = new InMemoryTextMessage();
    const s = await build(port);
    s.configured.add(T1);
    port.seed({ tenantId: T1, configured: true });
    await s.request.request({ registrationId: await s.register() });
    port.failNext(3);
    await s.pass();
    await s.pass();
    expect(await s.pass()).toMatchObject({ gaveUp: 1 });
    expect(s.events.map((e) => e.kind)).toContain('sms_send_dead_letter');
    expect(s.codes.rows[0]!.status).toBe('unsent');
  });

  it('P02 a tenant that chose another connector sends through that connector with no change to the request or the screens', async () => {
    const other = new InMemoryTextMessage();
    other.seed({ tenantId: T1, configured: true });
    const s = await build(other);
    s.configured.add(T1);
    const out = await s.request.request({ registrationId: await s.register() });
    await s.pass();
    expect(out).toEqual({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX3210' });
    expect(other.sent).toHaveLength(1);
    expect(other.sent[0]).toMatchObject({ tenantId: T1, to: '9876543210' });
  });

  it('P03 a tenant with no connector is refused with a clear error and nothing is queued', async () => {
    const s = await build(new InMemoryTextMessage());
    const e = (await s.request.request({ registrationId: await s.register() }).catch((x: unknown) => x)) as { status: number; code: string };
    expect([e.status, e.code]).toEqual([503, 'CONNECTOR_NOT_CONFIGURED']);
    expect(s.outboxRepo.entries.size).toBe(0);
    expect(s.events.map((x) => x.kind)).toEqual(['connector_not_configured']);
  });
});
