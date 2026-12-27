/**
 * @file    cus01-005-sign-in.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-01
 * @tc      TC-CUS01-005-S01, TC-CUS01-005-S02, TC-CUS01-005-S03, TC-CUS01-005-S04, TC-CUS01-005-S05, TC-CUS01-005-S06, TC-CUS01-005-S07, TC-CUS01-005-S08, TC-CUS01-005-S09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the nine security tests of the story "Platform checks the code and starts the customer session", run against the code check route with the real session, token, cookie, audit and fail-closed pieces.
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
import { PublicRoutes } from '../../config/public-routes.js';
import { SignInController } from '../../apps/customer-api/src/controllers/identity/sign-in.controller.js';
import { CustomerSessionTransformer } from '../../apps/customer-api/src/transformer/customer-session.transformer.js';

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

const refresh = (r: { headers: Record<string, unknown> }) => cookiesOf(r).find((c) => c.startsWith('cust_refresh='))!.split(';')[0]!.slice('cust_refresh='.length);
const access = (r: { headers: Record<string, unknown> }) => cookiesOf(r).find((c) => c.startsWith('cust_access='))!.split(';')[0]!.slice('cust_access='.length);
const me = (token?: string) => { const r = request(app.getHttpServer()).get('/api/customer/v1/me'); return token ? r.set('Authorization', `Bearer ${token}`) : r; };

describe('US-CUS01-005 security tests', () => {
  /**
   * @tc TC-CUS01-005-S01
   * @ac AC-US-CUS01-005-05
   * @owasp AC-SEC-CUS-04-03
   * Given a wrong, expired, used or locked code, when the message is read, then it reveals neither the correct code nor the account state.
   */
  it('TC-CUS01-005-S01 a wrong, expired, used or locked code message reveals neither the correct code nor the account state', async () => {
    const wrong = await verify({ registrationId: (await signIn()).handle, code: '111111' });
    const unknown = await verify({ registrationId: 'x.y.z-unknown-handle', code: '111111' });
    const used = await signIn({ status: 'used' });
    const usedRes = await verify({ registrationId: used.handle, code: '482915' });
    clock.t = NOW + 400_000;
    const expired = await verify({ registrationId: (await signIn()).handle, code: '482915' });
    clock.t = NOW;
    const lockedS = await signIn();
    let locked = await verify({ registrationId: lockedS.handle, code: '111111' });
    for (let i = 0; i < 4; i += 1) locked = await verify({ registrationId: lockedS.handle, code: '111111' });
    const texts = [wrong, unknown, usedRes, expired, locked].map((r) => JSON.stringify(r.body));
    for (const t of texts) expect(t).not.toMatch(/482915|exist|account|registered|customer|not found|unknown/i);
    expect(wrong.body.message).toBe(unknown.body.message);
    expect(usedRes.body.message).toBe(wrong.body.message);
    expect([wrong.body.code, unknown.body.code, usedRes.body.code]).toEqual(['CODE_WRONG', 'CODE_WRONG', 'CODE_WRONG']);
    expect([expired.body.code, locked.body.code]).toEqual(['CODE_EXPIRED', 'CODE_LOCKED']);
  });

  /**
   * @tc TC-CUS01-005-S02
   * @ac AC-US-CUS01-005-06
   * @owasp AC-SEC-CUS-04-04
   * Given a sign-in, when the cookies are set, then they are http-only, secure and same-site and a new session value is issued; an old one no longer works.
   */
  it('TC-CUS01-005-S02 the cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works', async () => {
    const fixated = 'attacker-known-refresh-value';
    const res = await verify({ registrationId: (await signIn()).handle, code: '482915' }, freshKey(), { Cookie: `cust_refresh=${fixated}; cust_access=${fixated}` });
    expect(res.status).toBe(200);
    for (const c of cookiesOf(res)) {
      expect(c).toMatch(/; HttpOnly/);
      expect(c).toMatch(/; Secure/);
      expect(c).toMatch(/; SameSite=Strict/);
      expect(c).toMatch(/; Path=\//);
      expect(c).not.toContain(fixated);
    }
    expect([...sessionsRepo.rows.values()].some((s) => s.refresh_hash.includes(fixated))).toBe(false);
    await expect(accessTokens.verify(fixated, 'customer-api')).rejects.toThrow();
    const a = await verify({ registrationId: (await signIn({ mobile: '9100099999' })).handle, code: '482915' });
    const b = await verify({ registrationId: (await signIn({ mobile: '9100099999' })).handle, code: '482915' });
    expect(refresh(a)).not.toBe(refresh(b));
    expect(access(a)).not.toBe(access(b));
    const stored = JSON.stringify([...sessionsRepo.rows.values()]);
    expect(stored).not.toContain(refresh(a));
  });

  /**
   * @tc TC-CUS01-005-S03
   * @ac AC-US-CUS01-005-07
   * @owasp AC-SEC-CUS-04-05
   * Given two verify calls with the same code at the same moment, when both run, then only one succeeds and one session is issued.
   */
  it('TC-CUS01-005-S03 two verify calls with the same code at the same moment: only one succeeds and one session is issued', async () => {
    const s = await signIn();
    const sessionsBefore = sessionsRepo.rows.size;
    const customersBefore = customers.rows.length;
    const results = await Promise.all([verify({ registrationId: s.handle, code: '482915' }), verify({ registrationId: s.handle, code: '482915' })]);
    expect(results.map((r) => r.status).sort()).toEqual([200, 401]);
    expect(results.find((r) => r.status === 401)!.body.code).toBe('CODE_WRONG');
    expect(sessionsRepo.rows.size - sessionsBefore).toBe(1);
    expect(customers.rows.length - customersBefore).toBe(1);
    expect(results.filter((r) => cookiesOf(r).length > 0)).toHaveLength(1);
  });

  /**
   * @tc TC-CUS01-005-S04
   * @ac AC-US-CUS01-005-08
   * @owasp AC-SEC-CUS-04-06
   * Given an ended session (idle, longest time, exit), when it is looked at, then it is revoked, removed from the active list and audited.
   */
  it('TC-CUS01-005-S04 an ended session (idle, longest time, exit) is revoked, removed from the active list and audited', async () => {
    for (const reason of ['idle', 'longest-time', 'exit'] as const) {
      const s = await signIn();
      const res = await verify({ registrationId: s.handle, code: '482915' });
      const customer = customers.rows.find((c) => c.customer_code === res.body.data.customerId)!;
      const family = [...sessionsRepo.rows.values()].filter((r) => r.owner_id === customer.id && r.status === 'active').at(-1)!.family_id;
      const before = auditRows.rows.length;
      const ended = await sessionService.end({ tenantId: T1, familyId: family, reason, actorId: customer.id });
      expect(ended.revoked).toBe(1);
      expect([...sessionsRepo.rows.values()].find((r) => r.family_id === family)!.status).not.toBe('active');
      expect((await sessionsRepo.listActive(T1, customer.id)).some((r) => r.family_id === family)).toBe(false);
      expect(auditRows.rows.length - before).toBe(1);
      expect(auditRows.rows.at(-1)!.what).toMatch(reason === 'idle' ? /idle-timeout/ : reason === 'exit' ? /sign-out/ : /absolute-timeout/);
    }
  });

  /**
   * @tc TC-CUS01-005-S05
   * @ac AC-US-CUS01-005-09
   * @owasp AC-SEC-CUS-04-07
   * Given the verify response, when it is read, then it tells browsers and proxies not to store it.
   */
  it('TC-CUS01-005-S05 the verify response tells browsers and proxies not to store it', async () => {
    const ok = await verify({ registrationId: (await signIn()).handle, code: '482915' });
    const bad = await verify({ registrationId: (await signIn()).handle, code: '111111' });
    for (const res of [ok, bad]) {
      expect(res.headers['cache-control']).toBe('no-store');
      expect(res.headers['pragma']).toBe('no-cache');
    }
  });

  /**
   * @tc TC-CUS01-005-S06
   * @ac AC-US-CUS01-005-10
   * @owasp AC-SEC-CUS-04-08
   * Given a code that is not six digits, when it is sent, then it is refused naming the field and nothing is checked.
   */
  it('TC-CUS01-005-S06 a code that is not six digits is refused naming the field and nothing is checked', async () => {
    const s = await signIn();
    const auditBefore = auditRows.rows.length;
    for (const code of ['12345', '1234567', 'abcdef', '12 456', "123456' OR '1'='1", '<script>', '']) {
      const res = await verify({ registrationId: s.handle, code });
      expect([res.status, res.body.fields.map((f: { field: string }) => f.field)]).toEqual([422, ['code']]);
    }
    expect(codes.rows.find((c) => c.id === s.cid)).toMatchObject({ tries: 0, status: 'issued' });
    expect(auditRows.rows.length).toBe(auditBefore);
    expect(securityEvents).toEqual([]);
  });

  /**
   * @tc TC-CUS01-005-S07
   * @ac AC-US-CUS01-005-11
   * @owasp AC-SEC-CUS-04-09
   * Given sign-ins that succeed, fail or lock, when they happen, then each is audited with the masked number, and repeated failures raise an alert.
   */
  it('TC-CUS01-005-S07 every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert', async () => {
    const mobile = '9100055555';
    const s = await signIn({ mobile });
    const before = auditRows.rows.length;
    for (let i = 0; i < 5; i += 1) await verify({ registrationId: s.handle, code: '111111' });
    const ok = await signIn({ mobile: '9100066666' });
    await verify({ registrationId: ok.handle, code: '482915' });
    const written = auditRows.rows.slice(before);
    expect(written.map((r) => r.kind)).toEqual(['refusal', 'refusal', 'refusal', 'refusal', 'refusal', 'action']);
    expect(written.slice(0, 5).every((r) => r.actor_id === '******5555' && r.tenant_id === T1)).toBe(true);
    expect(written[4]!.what).toMatch(/locked/);
    expect(written[5]).toMatchObject({ actor_id: '******6666' });
    expect(written.every((r) => Number.isFinite(Date.parse(r.occurred_at)))).toBe(true);
    expect(JSON.stringify(written.map((r) => [r.actor_id, r.what]))).not.toMatch(/9100055555|9100066666|111111|482915|Asha/);
    expect(securityEvents.filter((e) => e === 'sign_in_code_failures')).toHaveLength(2);
    expect(securityEvents).toContain('sign_in_code_locked');
  });

  /**
   * @tc TC-CUS01-005-S08
   * @ac AC-US-CUS01-005-12
   * @owasp AC-SEC-CUS-04-10
   * Given the permission or token check fails or times out inside the server, when a request arrives, then it is refused and never allowed.
   */
  it('TC-CUS01-005-S08 if the permission or token check fails inside the server the request is refused, never allowed', async () => {
    const s = await signIn();
    switches.latestForFail = true;
    const failed = await verify({ registrationId: s.handle, code: '482915' });
    expect(failed.status).toBe(403);
    expect(cookiesOf(failed)).toEqual([]);
    expect(securityEvents).toContain('check_failed');
    switches.latestForFail = false;
    switches.latestForSlowMs = 600;
    const slow = await verify({ registrationId: s.handle, code: '482915' });
    expect(slow.status).toBe(403);
    expect(cookiesOf(slow)).toEqual([]);
    expect(securityEvents).toContain('check_timeout');
    switches.latestForSlowMs = 0;
    expect(customers.rows.some((c) => c.mobile_hash === `mh-${T1}-${s.mobile}`)).toBe(false);
    const caller = await verify({ registrationId: (await signIn()).handle, code: '482915' });
    permissionsSeed(caller);
    switches.permissionsFail = true;
    const guarded = await me(access(caller));
    expect(guarded.status).toBe(403);
    expect(guarded.body.data).toBeUndefined();
  });

  /**
   * @tc TC-CUS01-005-S09
   * @ac AC-US-CUS01-005-13
   * @owasp AC-SEC-CUS-04-11
   * Given a staff access token, when it is sent to a customer route, then it is refused because the audiences differ.
   */
  it('TC-CUS01-005-S09 a staff access token sent to a customer route is refused because the audiences differ', async () => {
    const res = await verify({ registrationId: (await signIn()).handle, code: '482915' });
    const customer = customers.rows.find((c) => c.customer_code === res.body.data.customerId)!;
    permissionsSeed(res);
    const staffToken = await accessTokens.issue({ userId: customer.id, tenantId: T1, unitId: 'd1', sessionId: 'staff-session', audience: 'staff-api' });
    const refused = await me(staffToken);
    expect([refused.status, refused.body.code]).toEqual([401, 'SESSION_EXPIRED']);
    expect((await me()).status).toBe(401);
    const allowed = await me(access(res));
    expect([allowed.status, allowed.body.data]).toEqual([200, { ok: true }]);
    await expect(accessTokens.verify(access(res), 'staff-api')).rejects.toThrow();
  });
});

/** The customer of a sign-in may open the closed route: the permission is seeded for the customer, as the platform does at sign-in. */
function permissionsSeed(res: { body: { data: { customerId: string } } }): void {
  const customer = customers.rows.find((c) => c.customer_code === res.body.data.customerId)!;
  permissions.seed(T1, customer.id, ['customer.self']);
}
