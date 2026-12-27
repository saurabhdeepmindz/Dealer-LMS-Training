/**
 * @file    cus01-004-one-time-code.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-01
 * @tc      TC-CUS01-004-S01, TC-CUS01-004-S02, TC-CUS01-004-S03, TC-CUS01-004-S04, TC-CUS01-004-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the five security tests of the story "Customer asks for a one-time code by text message", run against the code request route with the real limiter, hasher, cipher and outbox.
 */
import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CallHandler, ExecutionContext, INestApplication, NestInterceptor } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Observable } from 'rxjs';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { HmacSigner, LogMasker, SecureRandom, TokenFactory } from '@libs/common';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { InMemoryOutboxEntryRepository, OutboxWriter, TenantContext } from '@libs/database';
import { CodeAttemptsPolicy, InMemoryCustomerRepository, InMemoryOneTimeCodeRepository, InMemoryRegistrationRepository, MobileMasker, OneTimeCodeHasher, OneTimeCodeService, RegistrationHandle, SessionExpiredException } from '@libs/identity';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor } from '@libs/security';
import { OneTimeCodeConfig } from '../../config/one-time-code.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { OneTimeCodeController } from '../../apps/customer-api/src/controllers/identity/one-time-code.controller.js';
import { CodeRequestTransformer } from '../../apps/customer-api/src/transformer/code-request.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> {
    const n = (this.counts.get(key) ?? 0) + 1;
    this.counts.set(key, n);
    return n;
  }
  async get(key: string): Promise<string | null> {
    return this.counts.has(key) ? String(this.counts.get(key)) : null;
  }
}

const keys = { async getKey() { return Buffer.alloc(32, 2); } };
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;

const cache = new MemoryCache();

/** The guards the customer app runs globally: the limit first, then the route guard with the written public list. */
export const buildGuards = () => {
  const repo = new InMemoryAuditEntryRepository();
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), repo, new LogMasker(), () => Date.parse('2026-12-27T10:00:00.000Z') + (n += 1), () => `e-${n}`);
  const routeGuard = new RouteGuard(
    { async verify() { throw new SessionExpiredException(); } },
    new PermissionResolver(new InMemoryRolePermissionReader()), new PublicRouteList(PublicRoutes), audit,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(cache), { name: 'default', limit: 1000, windowSeconds: 60 });
  return { routeGuard, rateGuard, audit: repo, writer: audit };
};

const T1 = '11111111-2222-3333-4444-555555555555';
const NOW = Date.parse('2027-01-10T10:00:00.000Z');
const clock = { t: NOW };
const dataKeys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const settings = new OneTimeCodeConfig({ OTC_LIFE_SECONDS: '240', OTC_RESEND_WAIT_SECONDS: '45' }).values();
const tenantContext = new TenantContext();
const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), dataKeys), new HmacSigner(dataKeys));
const cipher = new FieldCipher(dataKeys);
const registrations = new InMemoryRegistrationRepository();
const customers = new InMemoryCustomerRepository();
const codes = new InMemoryOneTimeCodeRepository();
const outboxRepo = new InMemoryOutboxEntryRepository();
/** Stand-in for the text message connector of the tenant: only `isConfigured` is asked on this route. */
const connector = { configured: true, async isConfigured(): Promise<boolean> { return this.configured; } };
const bodies = new Map<string, unknown>();
const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
const securityEvents: string[] = [];
class CountingRandom extends SecureRandom {
  digitsCalls: number[] = [];
  override digits(count: number): string { this.digitsCalls.push(count); return super.digits(count); }
}
const random = new CountingRandom();
let app: INestApplication;
let auditRows: InMemoryAuditEntryRepository;
let nId = 0;

/** Stand-in for the platform request step on a public route: the tenant from the signed registration handle (its first part) and an anonymous caller, so the repeat-protection step applies. */
class PublicStepStandIn implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest<{ caller?: unknown; body?: { registrationId?: unknown } }>();
    const handle = req.body?.registrationId;
    const tenantId = typeof handle === 'string' ? handle.split('.')[0] : undefined;
    if (!tenantId || !/^[0-9a-f-]{36}$/.test(tenantId)) return next.handle();
    req.caller = { tenantId, userId: 'anonymous' };
    return new Observable<unknown>((sub) => { const inner = tenantContext.run({ tenantId }, () => next.handle().subscribe(sub)); return () => inner.unsubscribe(); });
  }
}

beforeAll(async () => {
  const { routeGuard, rateGuard, audit, writer } = buildGuards();
  auditRows = audit;
  const service = new OneTimeCodeService({
    handles, registrations, connector, cipher, codes, tenant: tenantContext, masker: new MobileMasker(), random,
    attempts: new CodeAttemptsPolicy({ settings, limiter: new RateLimiter(cache), codes, now: () => clock.t }),
    hasher: new OneTimeCodeHasher(new HmacSigner(dataKeys)), outbox: new OutboxWriter(outboxRepo, tenantContext, () => clock.t, () => `ob-${(nId += 1)}`),
    tx: { run: async (work) => { try { const r = await work({ query: async () => ({ rows: [], rowCount: 0 }) } as never); outboxRepo.commit(); return r; } catch (e) { outboxRepo.discard(); throw e; } } },
    audit: writer, events: { emit: (kind: string) => { securityEvents.push(kind); } }, settings, now: () => clock.t, newId: () => `oc-${(nId += 1)}`,
  });
  const moduleRef = await Test.createTestingModule({
    controllers: [OneTimeCodeController],
    providers: [{ provide: OneTimeCodeService, useValue: service }, { provide: CodeRequestTransformer, useValue: new CodeRequestTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new PublicStepStandIn(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => clock.t }));
  await app.init();
});
afterAll(async () => app?.close());
beforeEach(() => { securityEvents.length = 0; cache.counts.clear(); codes.rows.length = 0; registrations.rows.length = 0; customers.rows.length = 0; outboxRepo.entries.clear(); clock.t = NOW; connector.configured = true; random.digitsCalls = []; });

const BASE = '/api/customer/v1/auth';
let keyNo = 0;
const freshKey = (): string => `req-key-${String((keyNo += 1)).padStart(12, '0')}`;
let phone = 9300000000;
const newMobile = (): string => String((phone += 1));

/** A registration made a moment ago for a number, as the registration route leaves it. */
const registered = async (mobile = newMobile(), known = false) => {
  const issued = await handles.issue(T1);
  const rid = `rg-${(nId += 1)}`;
  const mobileHash = `mh-${mobile}`;
  await registrations.insert(T1, { id: rid, tenant_id: T1, handle_hash: issued.hash, dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: await cipher.encrypt('Asha Verma', 'customer.name'), mobile_encrypted: await cipher.encrypt(mobile, 'customer.mobile'), mobile_hash: mobileHash, customer_id: null, status: 'new', created_at: new Date(NOW).toISOString() });
  if (known) await customers.insert(T1, { id: `cu-${(nId += 1)}`, tenant_id: T1, customer_code: `CU-KNOWN${nId}`, dealer_id: 'd1', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: mobileHash, language: 'en', created_at: '2026-12-01T00:00:00.000Z' });
  return { handle: issued.handle, mobile, rid };
};
const waitOver = (): void => { for (const k of [...cache.counts.keys()]) if (k.includes('rl:otc-wait')) cache.counts.delete(k); };
const ask = (body: unknown, key: string | null = freshKey()) => {
  let r = request(app.getHttpServer()).post(`${BASE}/code/request`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send(body as object);
};
/** The code of the newest queued message: the one place it is kept besides its hash, encrypted. */
const queuedCode = async (): Promise<string> => {
  const entry = [...outboxRepo.entries.values()].at(-1)!;
  return cipher.decrypt((entry.payload as { codeEncrypted: string }).codeEncrypted, 'otc.code');
};

const ROOT = join(import.meta.dirname, '..', '..', '..', '..');

describe('US-CUS01-004 security tests', () => {
  /**
   * @tc TC-CUS01-004-S01
   * @ac AC-US-CUS01-004-05
   * @owasp AC-SEC-CUS-02-02
   * Given a code request, when it is answered, then it reveals no more than the screen's own states and repeated requests are limited.
   */
  it('TC-CUS01-004-S01 a code request reveals no more than the screen\'s own states and repeated requests are limited', async () => {
    const known = await registered('9400000001', true);
    const fresh = await registered('9400000002', false);
    const a = await ask({ registrationId: known.handle });
    const b = await ask({ registrationId: fresh.handle });
    expect(Object.keys(a.body.data)).toEqual(['resendAfterSeconds', 'maskedMobile']);
    expect(Object.keys(b.body.data)).toEqual(['resendAfterSeconds', 'maskedMobile']);
    expect(JSON.stringify(a.body)).not.toMatch(/known|exist|account|customer|CU-/i);
    const second = await ask({ registrationId: known.handle });
    expect([second.status, second.body.code]).toEqual([429, 'CODE_RATE_LIMITED']);
    for (let i = 0; i < 4; i += 1) { waitOver(); await ask({ registrationId: fresh.handle }); }
    waitOver();
    expect((await ask({ registrationId: fresh.handle })).status).toBe(429);
  });

  /**
   * @tc TC-CUS01-004-S02
   * @ac AC-US-CUS01-004-06
   * @owasp AC-SEC-CUS-04-01
   * Given a code is made, when it is stored and answered, then it comes from the secure random source, is stored only as a keyed hash and is in no response, log line or error body.
   */
  it('TC-CUS01-004-S02 the code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body', async () => {
    const logged: string[] = [];
    const orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
    for (const k of ['log', 'warn', 'error', 'info'] as const) console[k] = (...a: unknown[]) => { logged.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ')); };
    const answers: unknown[] = [];
    let code = '';
    const r = await registered('9400000003');
    try {
      answers.push((await ask({ registrationId: r.handle })).body, (await ask({ registrationId: r.handle })).body, (await ask({ registrationId: '' })).body);
      code = await queuedCode();
    } finally {
      Object.assign(console, orig);
    }
    expect(random.digitsCalls).toEqual([6]);
    expect(code).toMatch(/^[0-9]{6}$/);
    const row = codes.rows.find((c) => c.registration_id === r.rid)!;
    expect(row.code_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(await new OneTimeCodeHasher(new HmacSigner(dataKeys)).matches(code, row.id, row.code_hash)).toBe(true);
    expect(JSON.stringify(codes.rows)).not.toContain(`"${code}"`);
    const visible = (v: unknown) => JSON.stringify(v).includes(code);
    expect(visible(answers)).toBe(false);
    expect(logged.join(' ')).not.toContain(code);
    expect(visible(auditRows.rows.map((e) => [e.actor_id, e.what]))).toBe(false);
    expect(JSON.stringify([...outboxRepo.entries.values()])).not.toContain(code);
  });

  /**
   * @tc TC-CUS01-004-S03
   * @ac AC-US-CUS01-004-07
   * @owasp AC-SEC-CUS-04-02
   * Given code requests over the limit, when they are refused, then the standard error does not say whether the number has an account.
   */
  it('TC-CUS01-004-S03 code requests over the limit are refused with the standard error that does not say whether the number has an account', async () => {
    const known = await registered('9400000004', true);
    const fresh = await registered('9400000005', false);
    await ask({ registrationId: known.handle });
    await ask({ registrationId: fresh.handle });
    const a = await ask({ registrationId: known.handle });
    const b = await ask({ registrationId: fresh.handle });
    expect([a.status, b.status]).toEqual([429, 429]);
    expect(Object.keys(a.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    const strip = (r: { body: Record<string, unknown> }) => ({ ...r.body, requestId: 0 });
    expect(strip(a)).toEqual(strip(b));
    expect(a.body.fields).toEqual(b.body.fields);
    expect(JSON.stringify(a.body)).not.toMatch(/account|exist|registered|customer/i);
  });

  /**
   * @tc TC-CUS01-004-S04
   * @ac AC-US-CUS01-004-08
   * @owasp AC-SEC-CUS-01-X-02
   * Given the code life, tries, wait and requests per hour, when they are read, then they come from typed central configuration.
   */
  it('TC-CUS01-004-S04 code life, tries, wait and requests per hour come from typed central configuration', async () => {
    expect(new OneTimeCodeConfig({}).values()).toEqual({ codeLength: 6, lifeSeconds: 300, maxTries: 5, resendWaitSeconds: 30, requestsPerHour: 5, lockSeconds: 900 });
    const r = await registered('9400000006');
    const res = await ask({ registrationId: r.handle });
    expect(res.body.data.resendAfterSeconds).toBe(45);
    const row = codes.rows.find((c) => c.registration_id === r.rid)!;
    expect(Date.parse(row.expires_at) - Date.parse(row.issued_at)).toBe(240_000);
    for (const env of [{ OTC_LIFE_SECONDS: '5' }, { OTC_MAX_TRIES: 'many' }, { OTC_REQUESTS_PER_HOUR: '0' }, { OTC_RESEND_WAIT_SECONDS: '1.5' }]) expect(() => new OneTimeCodeConfig(env).values()).toThrow();
    for (const file of ['libs/identity/src/services/one-time-code.service.ts', 'libs/identity/src/policies/code-attempts.policy.ts']) {
      const text = readFileSync(join(import.meta.dirname, '..', '..', file), 'utf8');
      expect(text, file).not.toMatch(/process\.env/);
      expect(text, file).not.toMatch(/[=:]\s*(300|900)\b/);
    }
  });

  /**
   * @tc TC-CUS01-004-S05
   * @ac AC-US-CUS01-004-09
   * @owasp AC-SEC-CUS-01-X-03
   * Given the epic, when the threat note is read, then it lists code guessing, number harvesting and text message pumping with the control for each.
   */
  it('TC-CUS01-004-S05 a threat note lists code guessing, number harvesting and text message pumping with the control for each', () => {
    const note = readFileSync(join(ROOT, 'docs', 'foundation', 'threat-notes', 'customer-sign-in.md'), 'utf8');
    for (const abuse of [/code guessing/i, /number harvesting/i, /text message pumping/i]) expect(note).toMatch(abuse);
    for (const control of ['AC-SEC-CUS-04-01', 'AC-SEC-CUS-04-02', 'AC-SEC-CUS-02-02', 'AC-SEC-CUS-01-X-02']) expect(note).toContain(control);
    expect(note).toMatch(/Reviewed by \| Not signed yet/);
  });
});
