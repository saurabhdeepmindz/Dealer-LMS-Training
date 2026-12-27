/**
 * @file    sign-in.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-01
 * @tc      TC-CUS01-005-C03, TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-V01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the sign-in route answers 200 with the customer and sets the session cookies for a right code, refuses a wrong, used, expired or locked code with the fixed answers, gives the same Customer ID to a returning number, and keeps to the contract of API-AUTH-03.
 */
import 'reflect-metadata';
import type { CallHandler, ExecutionContext, INestApplication, NestInterceptor } from '@nestjs/common';
import { Controller, Get } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Observable } from 'rxjs';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { HmacSigner, LogMasker, SecureRandom, TokenFactory } from '@libs/common';
import { AccessTokenService, IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, SessionEnd, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { CodeAttemptsPolicy, CodeVerificationService, CustomerIdGenerator, CustomerProvisioner, CustomerSessionService, InMemoryConsentRecordRepository, InMemoryCustomerRepository, InMemoryOneTimeCodeRepository, InMemoryRegistrationRepository, InMemorySessionRepository, OneTimeCodeHasher, RegistrationHandle, SessionExpiredException, SessionService } from '@libs/identity';
import type { OneTimeCodeRow, RegistrationRow } from '@libs/identity';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, NoStore, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RequirePermission, RouteGuard, SecurityHeadersInterceptor, SessionCookieWriter } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { SignInController } from './sign-in.controller.js';
import { CustomerSessionTransformer } from '../../transformer/customer-session.transformer.js';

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
    accessTokens,
    new PermissionResolver(permissions), new PublicRouteList(PublicRoutes), audit,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(cache), { name: 'default', limit: 1000, windowSeconds: 60 });
  return { routeGuard, rateGuard, audit: repo, writer: audit };
};

const T1 = '11111111-2222-3333-4444-555555555555';
const T2 = '99999999-2222-3333-4444-555555555555';
const NOW = Date.parse('2027-01-10T10:00:00.000Z');
const clock = { t: NOW };
const dataKeys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const tenantContext = new TenantContext();
const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), dataKeys), new HmacSigner(dataKeys));
const codeHasher = new OneTimeCodeHasher(new HmacSigner(dataKeys));
const cipher = new FieldCipher(dataKeys);
const registrations = new InMemoryRegistrationRepository();
const codes = new InMemoryOneTimeCodeRepository();
const customers = new InMemoryCustomerRepository();
const consentRecords = new InMemoryConsentRecordRepository();
const sessionsRepo = new InMemorySessionRepository();
const accessTokens = new AccessTokenService(dataKeys, () => clock.t, { accessTokenSeconds: 900 });
const bodies = new Map<string, unknown>();
const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
const securityEvents: string[] = [];
const switches = { permissionsFail: false, latestForFail: false, latestForSlowMs: 0 };

class SwitchablePermissions extends InMemoryRolePermissionReader {
  override async read(...args: Parameters<InMemoryRolePermissionReader['read']>) {
    if (switches.permissionsFail) throw new Error('permission store down');
    return super.read(...args);
  }
}
const permissions = new SwitchablePermissions();
let app: INestApplication;
let auditRows: InMemoryAuditEntryRepository;
let auditCalls: Record<string, unknown>[] = [];
let sessionService: CustomerSessionService;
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

/** A closed customer route, to show who may open it: only a good token of the customer audience with the permission. */
@Controller('api/customer/v1/me')
class MeController {
  @RequirePermission('customer.self')
  @NoStore()
  @Get()
  me(): { data: { ok: boolean } } {
    return { data: { ok: true } };
  }
}

beforeAll(async () => {
  const { routeGuard, rateGuard, audit, writer } = buildGuards();
  auditRows = audit;
  const recording = { record: async (e: unknown) => { auditCalls.push(e as never); return writer.record(e as never); }, recordRefusal: (e: unknown) => writer.recordRefusal(e as never) };
  const ender = new SessionEnd(sessionsRepo, { record: async (e) => { auditCalls.push(e as never); return writer.record({ ...e, kind: 'action' } as never); } }, { run: (w) => w() });
  const sessions = new SessionService(sessionsRepo, { async create() { nId += 1; return { value: `refresh-value-${nId}`, stored: String(nId).padStart(64, '0') }; } }, accessTokens, ender, () => clock.t, { idleSeconds: 90, absoluteSeconds: 28800 });
  const flags = { secure: true, httpOnly: true, sameSite: 'strict' as const };
  sessionService = new CustomerSessionService({
    sessions, ender, accessCookie: new SessionCookieWriter(flags, { name: 'cust_access' }), refreshCookie: new SessionCookieWriter(flags, { name: 'cust_refresh' }),
    settings: { async read() { return { idleSeconds: 90, noticeSeconds: 20 }; } },
  });
  const realLatest = codes.latestFor.bind(codes);
  codes.latestFor = async (...args) => {
    if (switches.latestForFail) throw new Error('data store down');
    if (switches.latestForSlowMs > 0) await new Promise((r) => setTimeout(r, switches.latestForSlowMs));
    return realLatest(...args);
  };
  const verification = new CodeVerificationService({
    handles, registrations, codes, hasher: codeHasher, cipher, tenant: tenantContext, tx: { run: async (w) => w({} as never) }, audit: recording as never,
    attempts: new CodeAttemptsPolicy({ settings: { resendWaitSeconds: 30, requestsPerHour: 5, maxTries: 5, lockSeconds: 900 }, limiter: { async hit() {} }, codes, now: () => clock.t }),
    provisioner: new CustomerProvisioner({ customers, consents: consentRecords, ids: new CustomerIdGenerator(new SecureRandom()), newId: () => `cu-${(nId += 1)}`, now: () => clock.t }),
    sessions: sessionService, events: { emit: (kind) => { securityEvents.push(kind); } }, settings: { maxTries: 5, lockSeconds: 900, alertAfterTries: 3 }, now: () => clock.t,
  });
  const moduleRef = await Test.createTestingModule({
    controllers: [SignInController, MeController],
    providers: [
      { provide: CodeVerificationService, useValue: verification }, { provide: CustomerSessionTransformer, useValue: new CustomerSessionTransformer() },
      { provide: FailClosedRunner, useValue: new FailClosedRunner({ emit: (kind: string) => { securityEvents.push(kind); } }, { timeoutMs: 250 }) },
    ],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new PublicStepStandIn(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => clock.t }));
  await app.init();
});
afterAll(async () => app?.close());
beforeEach(() => {
  securityEvents.length = 0; auditCalls = []; cache.counts.clear(); clock.t = NOW;
  switches.permissionsFail = false; switches.latestForFail = false; switches.latestForSlowMs = 0;
});

const BASE = '/api/customer/v1/auth';
let keyNo = 0;
const freshKey = (): string => `ver-key-${String((keyNo += 1)).padStart(12, '0')}`;
let phone = 9100000000;
const newMobile = (): string => String((phone += 1));

/** A registration with a number and an open code for it, as the code request leaves them. */
const signIn = async (o: { tenantId?: string; mobile?: string; code?: string; name?: string; status?: OneTimeCodeRow['status']; expiresIn?: number } = {}) => {
  const tenantId = o.tenantId ?? T1;
  const issued = await handles.issue(tenantId);
  const mobile = o.mobile ?? newMobile();
  const rid = `rg-${(nId += 1)}`;
  const reg: RegistrationRow = { id: rid, tenant_id: tenantId, handle_hash: issued.hash, dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: await cipher.encrypt(o.name ?? 'Asha Verma', 'customer.name'), mobile_encrypted: await cipher.encrypt(mobile, 'customer.mobile'), mobile_hash: `mh-${tenantId}-${mobile}`, customer_id: null, status: 'code-requested', created_at: new Date(NOW).toISOString() };
  await registrations.insert(tenantId, reg);
  const cid = `oc-${(nId += 1)}`;
  await codes.insert(tenantId, { id: cid, tenant_id: tenantId, registration_id: rid, code_hash: await codeHasher.hash(o.code ?? '482915', cid), issued_at: new Date(NOW).toISOString(), expires_at: new Date(NOW + (o.expiresIn ?? 300) * 1000).toISOString(), tries: 0, locked_until: null, status: o.status ?? 'issued' });
  return { handle: issued.handle, mobile, rid, cid, tenantId };
};
const verify = (body: unknown, key: string | null = freshKey(), extra: Record<string, string> = {}) => {
  let r = request(app.getHttpServer()).post(`${BASE}/code/verify`);
  if (key) r = r.set('Idempotency-Key', key);
  for (const [k, v] of Object.entries(extra)) r = r.set(k, v);
  return r.send(body as object);
};
const cookiesOf = (res: { headers: Record<string, unknown> }): string[] => (res.headers['set-cookie'] as string[] | undefined) ?? [];

describe('TC-CUS01-005-P01 to P03: a right code', () => {
  it('P01 gives 200 with the six fields of the contract, sets the session cookies, and no token in the body', async () => {
    const s = await signIn({ name: 'Asha Verma' });
    const res = await verify({ registrationId: s.handle, code: '482915' });
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(Object.keys(res.body.data)).toEqual(['customerId', 'name', 'language', 'idleSeconds', 'noticeSeconds', 'returning']);
    expect(res.body.data).toMatchObject({ name: 'Asha Verma', language: 'en', returning: false });
    const cookies = cookiesOf(res);
    expect(cookies).toHaveLength(2);
    expect(cookies.some((c) => c.startsWith('cust_access='))).toBe(true);
    expect(cookies.some((c) => c.startsWith('cust_refresh='))).toBe(true);
    expect(JSON.stringify(res.body)).not.toMatch(/cust_access|refresh-value|eyJ|9[0-9]{9}/);
  });

  it('P02 the platform makes the Customer ID at the first sign-in; the customer is asked for none and the body names none', async () => {
    const before = customers.rows.length;
    const s = await signIn();
    const res = await verify({ registrationId: s.handle, code: '482915' });
    expect(res.body.data.customerId).toMatch(/^CU-[2-9A-HJKMNP-TV-Za-b]{10}$/);
    expect(customers.rows.length - before).toBe(1);
    expect(customers.rows.at(-1)!.customer_code).toBe(res.body.data.customerId);
  });

  it('P03 a returning number on another device gets the same Customer ID and a new session', async () => {
    const mobile = newMobile();
    const a = await verify({ registrationId: (await signIn({ mobile })).handle, code: '482915' });
    const b = await verify({ registrationId: (await signIn({ mobile })).handle, code: '482915' });
    expect(b.body.data.customerId).toBe(a.body.data.customerId);
    expect(b.body.data.returning).toBe(true);
    expect(customers.rows.filter((c) => c.customer_code === a.body.data.customerId)).toHaveLength(1);
    const refresh = (r: { headers: Record<string, unknown> }) => cookiesOf(r).find((c) => c.startsWith('cust_refresh='))!.split(';')[0];
    expect(refresh(b)).not.toBe(refresh(a));
  });
});

describe('TC-CUS01-005-P04 to P07: the refusals', () => {
  it('P04 a wrong code gives 401 CODE_WRONG with the tries left, counting down', async () => {
    const s = await signIn();
    for (const left of ['4', '3']) {
      const res = await verify({ registrationId: s.handle, code: '000000' });
      expect([res.status, res.body.code, res.body.fields]).toEqual([401, 'CODE_WRONG', [{ field: 'triesLeft', message: left }]]);
    }
    expect(cookiesOf(await verify({ registrationId: s.handle, code: '000000' }))).toEqual([]);
  });

  it('P05 a code used once and sent again is refused as a wrong code', async () => {
    const s = await signIn();
    expect((await verify({ registrationId: s.handle, code: '482915' })).status).toBe(200);
    const again = await verify({ registrationId: s.handle, code: '482915' });
    expect([again.status, again.body.code]).toEqual([401, 'CODE_WRONG']);
    expect(cookiesOf(again)).toEqual([]);
  });

  it('P06 a code older than 5 minutes gives 410 CODE_EXPIRED', async () => {
    const s = await signIn();
    clock.t = NOW + 301_000;
    const res = await verify({ registrationId: s.handle, code: '482915' });
    expect([res.status, res.body.code]).toEqual([410, 'CODE_EXPIRED']);
  });

  it('P07 five wrong tries lock the code: 423 CODE_LOCKED with lockedUntil, and the right code is refused too', async () => {
    const s = await signIn();
    let last = await verify({ registrationId: s.handle, code: '000000' });
    for (let i = 0; i < 4; i += 1) last = await verify({ registrationId: s.handle, code: '000000' });
    expect([last.status, last.body.code]).toEqual([423, 'CODE_LOCKED']);
    expect(last.body.fields).toEqual([{ field: 'lockedUntil', message: new Date(NOW + 900_000).toISOString() }]);
    const right = await verify({ registrationId: s.handle, code: '482915' });
    expect([right.status, right.body.code]).toEqual([423, 'CODE_LOCKED']);
    expect(customers.rows.some((c) => c.mobile_hash === `mh-${T1}-${s.mobile}`)).toBe(false);
  });
});

describe('TC-CUS01-005-P08 and P09: the session and no daily file', () => {
  it('P08 the answer carries the idle and notice seconds of the tenant, and the session ends at the longest time of 8 hours', async () => {
    const s = await signIn();
    const res = await verify({ registrationId: s.handle, code: '482915' });
    expect([res.body.data.idleSeconds, res.body.data.noticeSeconds]).toEqual([90, 20]);
    const row = [...sessionsRepo.rows.values()].at(-1)!;
    expect(Date.parse(row.absolute_expires_at) - Date.parse(row.issued_at)).toBe(8 * 3600 * 1000);
  });

  it('P09 a customer signs in with no Customer ID file from the tenant: nothing is loaded before the first sign-in', async () => {
    const s = await signIn({ tenantId: T2, mobile: newMobile() });
    expect(customers.rows.filter((c) => c.tenant_id === T2)).toHaveLength(0);
    const res = await verify({ registrationId: s.handle, code: '482915' });
    expect(res.status).toBe(200);
    expect(customers.rows.filter((c) => c.tenant_id === T2)).toHaveLength(1);
  });
});

describe('TC-CUS01-005-V01 and C03: the contract of API-AUTH-03', () => {
  it('V01 a code that is not six digits gives 422 naming the code field; a missing key and an unlisted field are named too', async () => {
    const s = await signIn();
    for (const code of ['12345', '1234567', 'abcdef', '']) {
      const res = await verify({ registrationId: s.handle, code });
      expect([res.status, res.body.code, res.body.fields.map((f: { field: string }) => f.field)]).toEqual([422, 'VALIDATION_FAILED', ['code']]);
    }
    const noKey = await verify({ registrationId: s.handle, code: '482915' }, null);
    expect([noKey.status, noKey.body.fields[0].field]).toEqual([422, 'idempotencyKey']);
    const extra = await verify({ registrationId: s.handle, code: '482915', tenantId: T2 });
    expect([extra.status, extra.body.fields[0].field]).toEqual([422, 'tenantId']);
  });

  it('C03 POST code/verify takes registrationId and code and answers 200 or 401, 410, 422, 423 inside the standard envelope', async () => {
    const ok = await verify({ registrationId: (await signIn()).handle, code: '482915' });
    const wrong = await verify({ registrationId: (await signIn()).handle, code: '111111' });
    const expired = await (async () => { const s = await signIn({ expiresIn: -10 }); return verify({ registrationId: s.handle, code: '482915' }); })();
    const bad = await verify({ registrationId: 'x', code: '1' });
    expect([ok.status, wrong.status, expired.status, bad.status]).toEqual([200, 401, 410, 422]);
    expect(Object.keys(ok.body)).toEqual(['data']);
    for (const res of [wrong, expired, bad]) expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  });

  it('a repeat with the same Idempotency-Key gets the first answer and starts no second session', async () => {
    const s = await signIn();
    const key = freshKey();
    const before = sessionsRepo.rows.size;
    const first = await verify({ registrationId: s.handle, code: '482915' }, key);
    const second = await verify({ registrationId: s.handle, code: '482915' }, key);
    expect([first.status, second.status]).toEqual([200, 200]);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(sessionsRepo.rows.size - before).toBe(1);
  });
});

// Last on purpose: it uses up the limit of the test address.
describe('TC-CUS01-005-P01: the limit', () => {
  it('the limit per address gives the standard 429 after 10 calls in a minute', async () => {
    const s = await signIn();
    let last = 0;
    for (let i = 0; i < 14; i += 1) last = (await verify({ registrationId: s.handle, code: '000000' })).status;
    expect(last).toBe(429);
  });
});
