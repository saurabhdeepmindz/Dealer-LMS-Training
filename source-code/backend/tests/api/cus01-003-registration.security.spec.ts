/**
 * @file    cus01-003-registration.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-01
 * @tc      TC-CUS01-003-S01, TC-CUS01-003-S02, TC-CUS01-003-S03, TC-CUS01-003-S04, TC-CUS01-003-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the five security tests of the story "Customer registers with name, mobile number and consent", run over HTTP against the built route with the global guards, the repeat-protection step, the standard error filter, the real cipher, hash and handle classes and the in-memory stand-ins for the tables and the dealer token. Results go to docs/releases/R3/sprints/S06/test-results/security/.
 */
import 'reflect-metadata';
import type { CallHandler, ExecutionContext, INestApplication, NestInterceptor } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { from, switchMap, Observable } from 'rxjs';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { HmacSigner, LogMasker, SecureRandom, TokenFactory } from '@libs/common';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { ConsentChoicePolicy, ConsentNotice, ConsentService, InMemoryConsentNoticeRepository, InMemoryConsentRecordRepository, InMemoryCustomerRepository, InMemoryDealerTokenVerifier, InMemoryRegistrationRepository, InMemoryTenantSettings, MobileLookupHasher, MobileNumberPolicy, NoticeTextCleaner, PublicTenantResolver, RegistrationHandle, RegistrationService, SessionExpiredException } from '@libs/identity';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { RegistrationController } from '../../apps/customer-api/src/controllers/identity/registration.controller.js';
import { RegistrationTransformer } from '../../apps/customer-api/src/transformer/registration.transformer.js';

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
const T2 = '99999999-2222-3333-4444-555555555555';
const dataKeys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const tenantContext = new TenantContext();
const tokens = new InMemoryDealerTokenVerifier();
const notices = new InMemoryConsentNoticeRepository();
const consentRecords = new InMemoryConsentRecordRepository();
const customers = new InMemoryCustomerRepository();
const registrations = new InMemoryRegistrationRepository();
const bodies = new Map<string, unknown>();
const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
const securityEvents: string[] = [];
const hasher = new MobileLookupHasher(new HmacSigner(dataKeys));
const cipher = new FieldCipher(dataKeys);
let app: INestApplication;
let auditRows: InMemoryAuditEntryRepository;
let auditCalls: Record<string, unknown>[] = [];

/** Stand-in for the platform request step on a public route: the tenant of the signed dealer token (from the body) and an anonymous caller, so the repeat-protection step applies. A missing or bad token passes on with no tenant: the service refuses it. */
class PublicStepStandIn implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest<{ caller?: unknown; body?: { dealerToken?: unknown }; headers: Record<string, string | undefined> }>();
    const token = req.body?.dealerToken ?? req.headers['x-dealer-token'];
    if (typeof token !== 'string') return next.handle();
    return from(tokens.verify(token).catch(() => null)).pipe(switchMap((answer) => {
      if (!answer) return next.handle();
      req.caller = { tenantId: answer.tenantId, userId: 'anonymous' };
      return new Observable<unknown>((sub) => { const inner = tenantContext.run({ tenantId: answer.tenantId }, () => next.handle().subscribe(sub)); return () => inner.unsubscribe(); });
    }));
  }
}

const choices = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders.' },
  { key: 'improve-lessons', required: false, label: 'Improve', text: 'Better.' },
];
beforeAll(async () => {
  tokens.seed('good-token-0001', { tenantId: T1, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
  tokens.seed('kiosk-token-001', { tenantId: T1, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true, kioskId: 'k1' });
  tokens.seed('other-token-001', { tenantId: T2, dealerId: 'd9', dealerName: 'Far Motors', dealerActive: true });
  for (const tid of [T1, T2]) for (const language of ['en', 'hi']) notices.add(ConsentNotice.from({ id: `n-${tid}-${language}`, tenant_id: tid, language, version: 'v1', summary: 's', choices, never_kept_note: 'n', full_text: 'f', published_at: '2026-12-01T00:00:00.000Z' } as never));
  const { routeGuard, rateGuard, audit, writer } = buildGuards();
  auditRows = audit;
  const recording = { record: async (e: unknown) => { auditCalls.push(e as never); return writer.record(e as never); }, recordRefusal: (e: unknown) => writer.recordRefusal(e as never) };
  let n = 0;
  const keys = { async getKey(name: string) { return Buffer.alloc(32, name.length); } };
  const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), keys), new HmacSigner(keys));
  const consent = new ConsentService({ notices, records: consentRecords, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings: new InMemoryTenantSettings(), tenant: tenantContext, tx: { run: async (w) => w({} as never) }, audit: recording as never, now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `c-${(n += 1)}` });
  const service = new RegistrationService({
    resolver: new PublicTenantResolver({ tokens, handles, routes: PublicRoutes, audit: recording as never, events: { emit: (kind) => { securityEvents.push(kind); } } }),
    policy: new MobileNumberPolicy(), hasher, customers, registrations, cipher, handles, consent, tenant: tenantContext,
    tx: { run: async (w) => w({} as never) }, audit: recording as never, now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `r-${(n += 1)}`,
  });
  const moduleRef = await Test.createTestingModule({
    controllers: [RegistrationController],
    providers: [{ provide: RegistrationService, useValue: service }, { provide: RegistrationTransformer, useValue: new RegistrationTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new PublicStepStandIn(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => Date.parse('2026-12-27T10:00:00.000Z') }));
  await app.init();
});
afterAll(async () => app?.close());
beforeEach(() => { securityEvents.length = 0; auditCalls = []; cache.counts.clear(); });

const BASE = '/api/customer/v1/auth';
let keyNo = 0;
const freshKey = (): string => `reg-key-${String((keyNo += 1)).padStart(12, '0')}`;
const goodBody = (over: Record<string, unknown> = {}) => ({ name: 'Asha Verma', mobile: '9876543210', dealerToken: 'good-token-0001', language: 'en', consent: { learningRecord: true, messages: true, improveLessons: false }, ...over });
const register = (body: unknown, key: string | null = freshKey()) => {
  let r = request(app.getHttpServer()).post(`${BASE}/register`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send(body as object);
};
let phone = 9000000000;
const newMobile = (): string => String((phone += 1));

describe('US-CUS01-003 security tests', () => {
  /**
   * @tc TC-CUS01-003-S01
   * @ac AC-US-CUS01-003-09
   * @owasp AC-SEC-CUS-02-01
   * Given a name or number with hostile strings, when it is called, then the value is refused or treated as plain text, nothing is stored as code and no query changes.
   */
  it('TC-CUS01-003-S01 a name or number with hostile strings is refused or stored as plain text and no query changes', async () => {
    for (const name of ['<script>alert(1)</script>', 'Asha\u0000Verma', 'Asha\u202eVerma', '<img src=x onerror=alert(1)>']) {
      const res = await register(goodBody({ name, mobile: newMobile() }));
      expect([res.status, res.body.fields[0].field]).toEqual([422, 'name']);
      expect(JSON.stringify(res.body)).not.toMatch(/<script>|onerror/);
    }
    for (const mobile of ["9876543210' OR '1'='1", '9876543210; DROP TABLE customer', '../../etc/passwd', '98765\r\n43210']) {
      const res = await register(goodBody({ mobile }));
      expect([res.status, res.body.fields[0].field]).toEqual([422, 'mobile']);
    }
    const before = registrations.rows.length;
    const sqlName = "Robert'); DROP TABLE customer;--";
    const mobile = newMobile();
    expect((await register(goodBody({ name: sqlName, mobile }))).status).toBe(201);
    expect(registrations.rows.length).toBe(before + 1);
    const stored = registrations.rows.at(-1)!;
    expect(await cipher.decrypt(stored.name_encrypted, 'customer.name')).toBe(sqlName);
    expect(stored.name_encrypted).not.toContain('DROP');
    expect(customers.rows.every((c) => !JSON.stringify(c).includes('DROP'))).toBe(true);
  });

  /**
   * @tc TC-CUS01-003-S02
   * @ac AC-US-CUS01-003-10
   * @owasp AC-SEC-CUS-02-03
   * Given a registration stored, when the data store is read, then name and mobile number are encrypted with a keyed hash for lookup, and they do not appear in logs or error bodies.
   */
  it('TC-CUS01-003-S02 name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies', async () => {
    const logged: string[] = [];
    const orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
    for (const k of ['log', 'warn', 'error', 'info'] as const) console[k] = (...a: unknown[]) => { logged.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ')); };
    const mobile = '9123400001';
    let answers: unknown[] = [];
    try {
      answers = [(await register(goodBody({ name: 'Zainab Qureshi', mobile }))).body, (await register(goodBody({ name: 'Zainab Qureshi', mobile: '12345' }))).body, (await register(goodBody({ name: '', mobile }))).body];
    } finally {
      Object.assign(console, orig);
    }
    const wanted = await hasher.hash(T1, mobile);
    const mine = registrations.rows.find((r) => r.mobile_hash === wanted)!;
    const stored = JSON.stringify(registrations.rows) + JSON.stringify(consentRecords.rows);
    expect(stored).not.toMatch(/Zainab|Qureshi|9123400001/);
    expect(mine.mobile_hash).toBe(await hasher.hash(T1, mobile));
    expect(mine.mobile_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(await cipher.decrypt(mine.mobile_encrypted, 'customer.mobile')).toBe(mobile);
    expect(JSON.stringify(answers)).not.toMatch(/Zainab|Qureshi|9123400001/);
    expect(logged.join(' ')).not.toMatch(/Zainab|Qureshi|9123400001/);
    expect(JSON.stringify(auditRows.rows)).not.toMatch(/Zainab|Qureshi|9123400001/);
  });

  /**
   * @tc TC-CUS01-003-S03
   * @ac AC-US-CUS01-003-11
   * @owasp AC-SEC-CUS-02-04
   * Given the register call is sent twice (double tap, retry), when the second arrives, then no second registration is made.
   */
  it('TC-CUS01-003-S03 a register call sent twice makes no second registration', async () => {
    const key = freshKey();
    const body = goodBody({ mobile: newMobile() });
    const before = { registrations: registrations.rows.length, consent: consentRecords.rows.length, audit: auditRows.rows.length };
    const first = await register(body, key);
    const afterFirst = { registrations: registrations.rows.length, consent: consentRecords.rows.length, audit: auditRows.rows.length };
    const second = await register(body, key);
    expect([first.status, second.status]).toEqual([201, 201]);
    expect(second.body).toEqual(first.body);
    expect(registrations.rows.length).toBe(afterFirst.registrations);
    expect(consentRecords.rows.length).toBe(afterFirst.consent);
    expect(auditRows.rows.length).toBe(afterFirst.audit);
    expect(afterFirst.registrations - before.registrations).toBe(1);
  });

  /**
   * @tc TC-CUS01-003-S04
   * @ac AC-US-CUS01-003-12
   * @owasp AC-SEC-CUS-02-05
   * Given valid fields, when it is sent without the signed dealer token or with a token of another tenant, then it is refused and the refusal is written to the security log.
   */
  it('TC-CUS01-003-S04 a register call without the signed dealer token, or with a token that is not valid, is refused and written to the security log', async () => {
    const before = registrations.rows.length;
    for (const dealerToken of ['unknown-token-1', 'good-token-0001x', 'GOOD-TOKEN-0001', 'other-token-001'.replace('other', 'othex')]) {
      securityEvents.length = 0;
      const res = await register(goodBody({ dealerToken, mobile: newMobile() }));
      expect([res.status, res.body.code]).toEqual([403, 'INVALID_DEALER_TOKEN']);
      expect(securityEvents).toEqual(['invalid_dealer_token']);
      expect(JSON.stringify({ ...res.body, requestId: '' })).not.toMatch(/North Motors|Far Motors|"d1"|"d9"|d1\b|d9\b/);
    }
    const none = (({ dealerToken: _d, ...rest }) => rest)(goodBody({ mobile: newMobile() }));
    expect((await register(none)).status).toBe(422);
    expect(registrations.rows.length).toBe(before);
    const mixed = await register(goodBody({ dealerToken: 'other-token-001', mobile: '9555500001' }));
    expect(mixed.status).toBe(201);
    expect(registrations.rows.at(-1)).toMatchObject({ tenant_id: T2, dealer_id: 'd9' });
  });

  /**
   * @tc TC-CUS01-003-S05
   * @ac AC-US-CUS01-003-13
   * @owasp AC-SEC-CUS-02-07
   * Given a registration, when it is made, then an audit entry records who (masked number), what (registration, consent choices), when and result.
   */
  it('TC-CUS01-003-S05 a registration writes an audit entry with the masked number, choices, time and result', async () => {
    auditCalls = [];
    const before = auditRows.rows.length;
    const mobile = '9444411111';
    expect((await register(goodBody({ mobile, consent: { learningRecord: true, messages: false, improveLessons: true } }))).status).toBe(201);
    const entry = auditCalls.find((e) => String(e.what).startsWith('registration made'))!;
    expect(entry).toMatchObject({ kind: 'action', result: 'applied', tenantId: T1, actorId: '******1111' });
    expect(String(entry.what)).toBe('registration made; consent: learning-record, improve-lessons (notice v1)');
    expect(auditRows.rows.length - before).toBe(2);
    const written = auditRows.rows.slice(before);
    expect(written.every((r) => Number.isFinite(Date.parse(r.occurred_at)) && r.tenant_id === T1)).toBe(true);
    expect(JSON.stringify(written)).not.toMatch(/Asha|Verma|9444411111/);
  });
});
