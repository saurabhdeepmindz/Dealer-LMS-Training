/**
 * @file    registration.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-01
 * @tc      TC-CUS01-003-C01, TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of the story "Customer registers with name, mobile number and consent": the route answers over HTTP as the contract API-AUTH-01 says for a good call and for each refusal it names (P01 to P08), the contract check C01, and a register call sent twice makes no second registration (S03).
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
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { RegistrationController } from './registration.controller.js';
import { RegistrationTransformer } from '../../transformer/registration.transformer.js';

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

describe('TC-CUS01-003-P01 to P03: refusals name the field and save nothing', () => {
  it('P01 no name gives the standard 422 naming the name field', async () => {
    const { name: _n, ...noName } = goodBody();
    const res = await register(noName);
    expect(res.status).toBe(422);
    expect(res.body.code).toBe('VALIDATION_FAILED');
    expect(res.body.fields.map((f: { field: string }) => f.field)).toEqual(['name']);
    expect(registrations.rows).toHaveLength(0);
  });

  it('P02 a number that is not ten digits gives 422 naming the mobile field; +91 is allowed', async () => {
    for (const mobile of ['12345', '98765432101234', 'abcdefghij']) {
      const res = await register(goodBody({ mobile }));
      expect([res.status, res.body.fields[0].field]).toEqual([422, 'mobile']);
    }
    expect(registrations.rows).toHaveLength(0);
    expect((await register(goodBody({ mobile: `+91${newMobile()}` }))).status).toBe(201);
  });

  it('P03 a learning record that is not true is refused and nothing is saved', async () => {
    const before = registrations.rows.length;
    for (const consent of [{ learningRecord: false }, {}]) {
      const res = await register(goodBody({ mobile: newMobile(), consent }));
      expect(res.status).toBe(422);
      expect(res.body.fields[0].field).toMatch(/^consent/);
    }
    expect(registrations.rows.length).toBe(before);
  });

  it('P03 a missing Idempotency-Key gives 422 naming it, and an unlisted field gives 422 naming the field', async () => {
    const noKey = await register(goodBody({ mobile: newMobile() }), null);
    expect([noKey.status, noKey.body.fields[0].field]).toEqual([422, 'idempotencyKey']);
    const extra = await register(goodBody({ mobile: newMobile(), role: 'admin' }));
    expect([extra.status, extra.body.fields[0].field]).toEqual([422, 'role']);
  });
});

describe('TC-CUS01-003-P04: a good registration', () => {
  it('P04 gives 201 with the registrationId and alreadyRegistered false, records the choices, and sends no code', async () => {
    const mobile = newMobile();
    const res = await register(goodBody({ mobile }));
    expect(res.status).toBe(201);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(Object.keys(res.body.data).sort()).toEqual(['alreadyRegistered', 'registrationId']);
    expect(res.body.data.alreadyRegistered).toBe(false);
    expect(res.body.data.registrationId.split('.')).toHaveLength(3);
    const hash = await hasher.hash(T1, mobile);
    const row = registrations.rows.find((r) => r.mobile_hash === hash)!;
    expect(row.status).toBe('new');
    expect((await consentRecords.findByOwner(T1, { registrationId: row.id })).map((c) => [c.choice, c.given])).toEqual([['learning-record', true], ['messages', true], ['improve-lessons', false]]);
    expect(customers.rows).toHaveLength(0);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('TC-CUS01-003-P05: the dealer comes from the signed token', () => {
  it('P05 links the registration to the dealer of the token; a body that names a dealer or tenant is refused', async () => {
    const mobile = newMobile();
    await register(goodBody({ mobile }));
    const hash = await hasher.hash(T1, mobile);
    expect(registrations.rows.find((r) => r.mobile_hash === hash)).toMatchObject({ dealer_id: 'd1', tenant_id: T1 });
    for (const field of ['dealerId', 'tenantId']) {
      const res = await register(goodBody({ mobile: newMobile(), [field]: 'd9' }));
      expect([res.status, res.body.fields[0].field]).toEqual([422, field]);
    }
  });
});

describe('TC-CUS01-003-P06: a known number', () => {
  it('P06 answers alreadyRegistered true and makes no second customer or Customer ID', async () => {
    const mobile = newMobile();
    await customers.insert(T1, { id: 'cu-known', tenant_id: T1, customer_code: 'CUS-KNOWN', dealer_id: 'd1', name_encrypted: 'k1.n.n', mobile_encrypted: 'k1.m.m', mobile_hash: await hasher.hash(T1, mobile), language: 'en', created_at: '2026-12-01T00:00:00.000Z' });
    const res = await register(goodBody({ mobile }));
    expect([res.status, res.body.data.alreadyRegistered]).toEqual([201, true]);
    const hash = await hasher.hash(T1, mobile);
    expect(customers.rows.filter((c) => c.mobile_hash === hash)).toHaveLength(1);
  });
});

describe('TC-CUS01-003-P07 and P08: the choices and what is not kept', () => {
  it('P07 stores both optional choices as sent, ticked or unticked', async () => {
    for (const [messages, improveLessons] of [[false, false], [true, true]] as const) {
      const mobile = newMobile();
      expect((await register(goodBody({ mobile, consent: { learningRecord: true, messages, improveLessons } }))).status).toBe(201);
      const mine = registrations.rows.at(-1)!;
      const given = Object.fromEntries((await consentRecords.findByOwner(T1, { registrationId: mine.id })).map((c) => [c.choice, c.given]));
      expect(given).toEqual({ 'learning-record': true, messages, 'improve-lessons': improveLessons });
    }
  });

  it('P08 the stored registration holds no field for a child, an identity document number, or a face or voice recording', async () => {
    await register(goodBody({ mobile: newMobile() }));
    expect(Object.keys(registrations.rows.at(-1)!).join(' ')).not.toMatch(/child|aadhaar|identity|face|voice/i);
  });
});

describe('TC-CUS01-003-S03: a register call sent twice', () => {
  it('S03 the repeat with the same key gets the first answer and makes no second registration', async () => {
    const key = freshKey();
    const body = goodBody({ mobile: newMobile() });
    const before = registrations.rows.length;
    const first = await register(body, key);
    const second = await register(body, key);
    expect([first.status, second.status]).toEqual([201, 201]);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(registrations.rows.length - before).toBe(1);
  });
});

describe('TC-CUS01-003-C01: contract check of API-AUTH-01', () => {
  it('C01 POST register takes name, mobile, dealerToken, language and consent and answers 201, 403 or 422 inside the standard envelope', async () => {
    const ok = await register(goodBody({ mobile: newMobile() }));
    const noToken = await register(goodBody({ mobile: newMobile(), dealerToken: 'unknown-token-1' }));
    const bad = await register(goodBody({ name: '' }));
    expect([ok.status, noToken.status, bad.status]).toEqual([201, 403, 422]);
    expect(Object.keys(ok.body)).toEqual(['data']);
    for (const res of [noToken, bad]) expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(noToken.body.code).toBe('INVALID_DEALER_TOKEN');
  });
});

// Last on purpose: it uses up the limit of the test address.
describe('TC-CUS01-003-P01: the limit', () => {
  it('P01 the limit per address gives the standard 429 after 10 calls in a minute', async () => {
    let last = 201;
    for (let i = 0; i < 14; i += 1) last = (await register(goodBody({ mobile: newMobile() }))).status;
    expect(last).toBe(429);
  });
});
