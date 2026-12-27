/**
 * @file    one-time-code.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-01
 * @tc      TC-CUS01-004-C02, TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the code request route answers the wait and the masked number for a good call, refuses a closed registration, a tenant with no connector, a second request inside the wait and a sixth in an hour, and keeps to the contract of API-AUTH-02.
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
import { OneTimeCodeConfig } from '../../../../../config/one-time-code.js';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { OneTimeCodeController } from './one-time-code.controller.js';
import { CodeRequestTransformer } from '../../transformer/code-request.transformer.js';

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

describe('TC-CUS01-004-P01: a good request', () => {
  it('P01 gives 200 with the wait and the masked number, queues one message, and holds no code or full number in the answer', async () => {
    const r = await registered('9876543210');
    const res = await ask({ registrationId: r.handle });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { resendAfterSeconds: 45, maskedMobile: '+91 98XXXX3210' } });
    expect(outboxRepo.entries.size).toBe(1);
    expect(JSON.stringify(res.body)).not.toMatch(/9876543210|[0-9]{6}/);
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('P01 a known number gets the same kind of answer as a new one', async () => {
    const a = await ask({ registrationId: (await registered('9876500001', true)).handle });
    const b = await ask({ registrationId: (await registered('9876500002', false)).handle });
    expect([a.status, b.status]).toEqual([200, 200]);
    expect(Object.keys(a.body.data)).toEqual(Object.keys(b.body.data));
    expect(a.body.data.resendAfterSeconds).toBe(b.body.data.resendAfterSeconds);
  });

  it('P01 a double tap with the same Idempotency-Key sends one message only', async () => {
    const r = await registered();
    const key = freshKey();
    const first = await ask({ registrationId: r.handle }, key);
    const second = await ask({ registrationId: r.handle }, key);
    expect([first.status, second.status]).toEqual([200, 200]);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(outboxRepo.entries.size).toBe(1);
    expect(codes.rows).toHaveLength(1);
  });
});

describe('TC-CUS01-004-P02: the hand-off cannot start', () => {
  it('P02 a tenant with no working connector gives 503 CONNECTOR_NOT_CONFIGURED, keeps the registration so the customer can try again', async () => {
    const r = await registered();
    connector.configured = false;
    const res = await ask({ registrationId: r.handle });
    expect([res.status, res.body.code]).toEqual([503, 'CONNECTOR_NOT_CONFIGURED']);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(registrations.rows.find((x) => x.id === r.rid)).toMatchObject({ status: 'new' });
    expect(codes.rows).toHaveLength(0);
    expect(securityEvents).toEqual(['connector_not_configured']);
    connector.configured = true;
    expect((await ask({ registrationId: r.handle })).status).toBe(200);
  });

  it('P02 a registration that is unknown or used up gives 409 CONFLICT', async () => {
    const res = await ask({ registrationId: 'unknown.registration.handle' });
    expect([res.status, res.body.code]).toEqual([409, 'CONFLICT']);
    const used = await registered();
    await registrations.markUsed(T1, used.rid, null);
    expect((await ask({ registrationId: used.handle })).status).toBe(409);
  });
});

describe('TC-CUS01-004-P03: the wait of 30 seconds', () => {
  it('P03 a second request inside the wait is refused with 429 and the wait left; after the wait a new code is sent and the old one stops working', async () => {
    const r = await registered();
    expect((await ask({ registrationId: r.handle })).status).toBe(200);
    const early = await ask({ registrationId: r.handle });
    expect([early.status, early.body.code]).toEqual([429, 'CODE_RATE_LIMITED']);
    expect(Number(early.body.fields[0].message)).toBeGreaterThan(0);
    expect(early.body.fields[0].field).toBe('retryAfterSeconds');
    expect(codes.rows).toHaveLength(1);
    waitOver();
    expect((await ask({ registrationId: r.handle })).status).toBe(200);
    expect(codes.rows.map((c) => c.status)).toEqual(['superseded', 'issued']);
  });
});

describe('TC-CUS01-004-P04: five an hour', () => {
  it('P04 the sixth request in an hour is refused with a wait message', async () => {
    const r = await registered();
    for (let i = 0; i < 5; i += 1) { waitOver(); expect((await ask({ registrationId: r.handle })).status).toBe(200); }
    waitOver();
    const sixth = await ask({ registrationId: r.handle });
    expect([sixth.status, sixth.body.code]).toEqual([429, 'CODE_RATE_LIMITED']);
    expect(Number(sixth.body.fields[0].message)).toBeGreaterThan(0);
    expect(codes.rows).toHaveLength(5);
  });
});

describe('TC-CUS01-004-C02: contract check of API-AUTH-02', () => {
  it('C02 POST code/request takes registrationId and answers 200, 409, 422, 429 or 503 inside the standard envelope', async () => {
    const ok = await ask({ registrationId: (await registered()).handle });
    const conflict = await ask({ registrationId: 'unknown.registration.handle' });
    const bad = await ask({ registrationId: '' });
    const noKey = await ask({ registrationId: (await registered()).handle }, null);
    const extra = await ask({ registrationId: (await registered()).handle, mobile: '9876543210' });
    expect([ok.status, conflict.status, bad.status, noKey.status, extra.status]).toEqual([200, 409, 422, 422, 422]);
    expect(Object.keys(ok.body)).toEqual(['data']);
    for (const res of [conflict, bad, noKey, extra]) expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect([bad.body.fields[0].field, noKey.body.fields[0].field, extra.body.fields[0].field]).toEqual(['registrationId', 'idempotencyKey', 'mobile']);
  });
});

// Last on purpose: it uses up the limit of the test address.
describe('TC-CUS01-004-P01: the limit per address', () => {
  it('the limit per address gives the standard 429 after 10 calls in a minute', async () => {
    let last = 0;
    for (let i = 0; i < 14; i += 1) last = (await ask({ registrationId: 'unknown.registration.handle' })).status;
    expect(last).toBe(429);
  });
});
