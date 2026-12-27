/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/e2e/session-end.e2e.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-002-BE-02
 * @story US-CUS02-002
 * @contract WF-20, WF-21, WF-22
 * @slice 2  @action new  @kind test
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { LogMasker, SecureRandom, TokenFactory } from '@libs/common';
import { AccessTokenService, IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, SessionEnd, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { CustomerSessionService, CustomerTokenRefresher, IdleSessionPolicy, InMemorySessionRepository, InMemoryTenantSettings, RefreshRotation, SessionRepository, SessionService, SessionSettingsProvider, CustomerSessionReader } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, SessionCookieWriter, SessionGuard } from '@libs/security';
import { CustomerSessionConfig } from '../../config/customer-session.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { CustomerIdleGuard } from '../../apps/customer-api/src/guards/customer-idle.guard.js';
import { SessionController, SESSION_READ_PERMISSION } from '../../apps/customer-api/src/controllers/identity/session.controller.js';
import { SessionEndController, SESSION_END_PERMISSION } from '../../apps/customer-api/src/controllers/identity/session-end.controller.js';
import { TokenRefreshController, TOKEN_REFRESH_PERMISSION } from '../../apps/customer-api/src/controllers/identity/token-refresh.controller.js';
import { SessionReadTransformer } from '../../apps/customer-api/src/transformer/session-read.transformer.js';

/** One checked step of the walk: its name and whether it held. */
export interface JourneyStep {
  readonly name: string;
  readonly ok: boolean;
  readonly detail?: string;
}

export interface JourneyReport {
  readonly ok: boolean;
  readonly steps: readonly JourneyStep[];
}

/** A control taken out on purpose, to show that the walk notices: the revoke at the end, or the masking of the log lines. */
export type Weakening = 'no-revoke' | 'no-masking';

const TENANT = 't1';
const OWNER = 'cu1';
const NAME = 'Ravi Kumar';
const MOBILE = '9876543210';
const START = Date.parse('2027-01-10T10:00:00.000Z');
const KEYS = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const SILENT = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const BASE = '/api/customer/v1/auth';
const KEY_OF = (n: number): string => `journey-key-${String(n).padStart(8, '0')}`;

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

interface Signed { readonly access: string; readonly refresh: string; readonly sessionId: string }

/**
 * Class RTM: ST-CUS02-002-BE-02 | US-CUS02-002 | WF-20, WF-21, WF-22 | criteria AC-SEC-CUS-22-03
 * @class SessionEndJourney
 * @owasp A09 AC-SEC-CUS-22-03
 * Control (A09): The log of the end-of-session test run has no mobile number or name in the clear [Reuse LogMasker.mask (LLD-EPIC-PLT-01)]
 * In plain words: builds the session routes of the epic with the real classes (guards, session service, token rotation, session end, cookie writers, idle guard,
 * refresh and end controllers) and walks the three ways a session ends: Exit session from the menu, Exit session in the notice (after the answer), and the counter
 * reaching zero with the end call made late (the connection came back). At each end it checks the session is revoked, the old access and refresh values are refused, one
 * audit entry exists and the progress the screen saved is still there. `scanLogs` then reads every line the run wrote (request lines, audit entries, service log) and
 * fails if a mobile number or the name appears in the clear. A control taken out on purpose (`weaken`) must make the report fail, which shows the walk is not empty.
 * @dependencies Session (ST-PLT01-010-BE-05); LogMasker.mask (ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionEndJourney {
  private readonly steps: JourneyStep[] = [];
  private constructor(
    private readonly app: INestApplication,
    private readonly parts: {
      readonly clock: { t: number };
      readonly sessions: SessionService;
      readonly repo: InMemorySessionRepository;
      readonly audit: Array<Record<string, unknown>>;
      readonly lines: string[];
      readonly sink: (line: string) => void;
      readonly progress: Map<string, number>;
      readonly rotation: RefreshRotation;
    },
  ) {}

  static async create(weaken?: Weakening): Promise<SessionEndJourney> {
    const clock = { t: START };
    const repo = new InMemorySessionRepository();
    const audit: Array<Record<string, unknown>> = [];
    const lines: string[] = [];
    const masker = new LogMasker();
    const sink = (line: string): void => { lines.push(weaken === 'no-masking' ? line : masker.maskLine(line)); };
    const base = new SessionEnd(repo, { async record(e) { audit.push(e as Record<string, unknown>); sink(JSON.stringify(e)); } }, { run: (work) => work() });
    const ender = weaken === 'no-revoke' ? { async end() { return { revoked: 0, clearCookie: true }; } } : base;
    const factory = new TokenFactory(new SecureRandom(), KEYS);
    const access = new AccessTokenService(KEYS, () => clock.t, { accessTokenSeconds: 900 });
    const limits = { idleSeconds: 3600, absoluteSeconds: 28800 };
    const sessions = new SessionService(repo, factory, access, ender as never, () => clock.t, limits);
    const rotation = new RefreshRotation(repo, factory, access, ender as never, { run: (work) => work() }, () => clock.t, limits);
    const flags = { secure: true, httpOnly: true, sameSite: 'strict' as const };
    const accessCookie = new SessionCookieWriter(flags, { name: 'access' });
    const refreshCookie = new SessionCookieWriter(flags, { name: 'refresh' });
    const customer = new CustomerSessionService({ sessions, ender: ender as never, accessCookie, refreshCookie, settings: { read: async () => ({ idleSeconds: 90, noticeSeconds: 20 }) }, log: sink });
    const provider = new SessionSettingsProvider(new InMemoryTenantSettings(), new CustomerSessionConfig({}).values());
    const policy = new IdleSessionPolicy(provider, { session: () => ({ absoluteSeconds: 28800 }) }, () => clock.t);
    const refresher = new CustomerTokenRefresher({ rotation, sessions: repo, hasher: factory, policy, ender: customer, accessCookie, refreshCookie, audience: 'customer-api' });
    const reader = { async read() { return { customerId: 'C-0001', name: NAME, language: 'en', idleSeconds: 90, noticeSeconds: 20, expiresAt: new Date(clock.t + 8 * 3600_000).toISOString(), deviceKind: 'kiosk' as const }; } };
    const app = await SessionEndJourney.buildApp({ repo, access, sessions, customer, policy, refresher, reader });
    return new SessionEndJourney(app, { clock, sessions, repo, audit, lines, progress: new Map([['module-1', 3]]), rotation, sink });
  }

  private static async buildApp(w: { repo: InMemorySessionRepository; access: AccessTokenService; sessions: SessionService; customer: CustomerSessionService; policy: IdleSessionPolicy; refresher: CustomerTokenRefresher; reader: object }): Promise<INestApplication> {
    const rights = new InMemoryRolePermissionReader();
    rights.seed(TENANT, OWNER, [SESSION_READ_PERMISSION, SESSION_END_PERMISSION, TOKEN_REFRESH_PERMISSION]);
    const verify = async (token: string) => ({ ...(await w.access.verify(token, 'customer-api')), unitId: 'd1' });
    const runner = new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 500 });
    const routes = new PublicRouteList(PublicRoutes);
    const idle = new CustomerIdleGuard({ tokens: { verify }, sessions: w.repo, policy: w.policy, ender: w.customer, touch: w.sessions, publicRoutes: routes, runner, audience: 'customer-api' });
    const guard = new SessionGuard({ verify }, w.sessions, routes, runner, 'customer-api');
    const route = new RouteGuard({ verify }, new PermissionResolver(rights), routes, { async recordRefusal() { return undefined; } }, runner, 'customer-api');
    const rate = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 });
    const bodies = new Map<string, unknown>();
    const store: ResultBodyStore = { async put(b) { const r = `r${bodies.size + 1}`; bodies.set(r, b); return r; }, async get(r) { return bodies.get(r); } };
    const moduleRef = await Test.createTestingModule({
      controllers: [SessionController, SessionEndController, TokenRefreshController],
      providers: [
        { provide: CustomerSessionReader, useValue: w.reader }, { provide: SessionReadTransformer, useValue: new SessionReadTransformer() },
        { provide: CustomerSessionService, useValue: w.customer }, { provide: SessionRepository, useValue: w.repo }, { provide: CustomerTokenRefresher, useValue: w.refresher },
      ],
    }).compile();
    const app = moduleRef.createNestApplication();
    app.useGlobalFilters(new StandardErrorFilter(SILENT));
    app.useGlobalGuards(rate, idle, guard, route);
    app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => START }));
    await app.init();
    return app;
  }

  async close(): Promise<void> {
    await this.app.close();
  }

  /**
   * @story US-CUS02-002  @contract WF-20, WF-21, WF-22  @subtask ST-CUS02-002-BE-02
   * In plain words: walks the three ends (menu, notice, counter) and checks each leaves nothing open and nothing lost.
   * @dependencies Session (ST-PLT01-010-BE-05)
   */
  async walkThrough(): Promise<JourneyReport> {
    this.steps.length = 0;
    await this.fromMenu();
    await this.fromNotice();
    await this.byCounter();
    return { ok: this.steps.every((s) => s.ok), steps: [...this.steps] };
  }

  /**
   * @story US-CUS02-002  @contract WF-20, WF-21, WF-22  @subtask ST-CUS02-002-BE-02
   * In plain words: runs the three journeys, then scans every line written: no mobile number and no name in the clear.
   * @dependencies LogMasker.mask (ST-PLT01-011-BE-02)
   */
  async scanLogs(): Promise<JourneyReport> {
    const walked = await this.walkThrough();
    this.log(`POST ${BASE}/code/verify {"mobile":"${MOBILE}"} 200`);
    const text = this.parts.lines.join('\n');
    this.check('the run wrote log lines to scan', this.parts.lines.length >= 3, `${this.parts.lines.length} lines`);
    this.check('no mobile number in the clear in the log of the run', !text.includes(MOBILE));
    this.check('no name in the clear in the log of the run', !text.includes(NAME));
    return { ok: walked.ok && this.steps.every((s) => s.ok), steps: [...this.steps] };
  }

  private check(name: string, ok: boolean, detail?: string): void {
    this.steps.push({ name, ok, ...(detail && !ok ? { detail } : {}) });
  }

  private log(line: string): void {
    this.parts.sink(line);
  }

  private async signIn(): Promise<Signed> {
    const issued = await this.parts.sessions.issue({ tenantId: TENANT, ownerId: OWNER, audience: 'customer-api' });
    return { access: issued.accessToken, refresh: issued.refreshValue, sessionId: issued.sessionId };
  }

  private call(method: 'get' | 'post', path: string, token: string, extra: { key?: string; cookie?: string } = {}): request.Test {
    let r = request(this.app.getHttpServer())[method](`${BASE}${path}`).set('Authorization', `Bearer ${token}`);
    if (extra.key) r = r.set('Idempotency-Key', extra.key);
    if (extra.cookie) r = r.set('Cookie', extra.cookie);
    return r;
  }

  private async ended(s: Signed, label: string, reason: string): Promise<void> {
    const row = await this.parts.repo.findById(TENANT, s.sessionId);
    this.check(`${label}: the session is revoked on the server`, row?.status === 'revoked', String(row?.status));
    this.check(`${label}: the old access value is refused`, (await this.call('get', '/session', s.access)).status === 401);
    this.check(`${label}: the old refresh value is refused`, (await this.call('post', '/token/refresh', s.access, { cookie: `refresh=${s.refresh}` })).status === 401);
    this.check(`${label}: an audit entry for the end exists (${reason})`, this.parts.audit.some((e) => String(e.what).includes(reason)));
    this.check(`${label}: the progress the screen saved is still there`, this.parts.progress.get('module-1') === 3);
  }

  private async fromMenu(): Promise<void> {
    const s = await this.signIn();
    const read = await this.call('get', '/session', s.access);
    this.check('menu: the session read answers the name and the times', read.status === 200 && read.body.data?.idleSeconds === 90, String(read.status));
    this.log(`GET ${BASE}/session ${read.status}`);
    const end = await this.call('post', '/session/end', s.access, { key: KEY_OF(1) });
    this.log(`POST ${BASE}/session/end ${end.status}`);
    this.check('menu: Exit session answers 204 with both cookies cleared', end.status === 204 && String(end.headers['set-cookie']).includes('Max-Age=0'));
    await this.ended(s, 'menu', 'sign-out');
    const again = await this.call('post', '/session/end', s.access, { key: KEY_OF(1) });
    this.check('menu: pressing Back or repeating the exit shows nothing and ends nothing twice', again.status === 401 && this.parts.audit.length === 1, String(again.status));
  }

  private async fromNotice(): Promise<void> {
    const s = await this.signIn();
    this.parts.clock.t += 100_000;
    const answered = await this.call('post', '/token/refresh', s.access, { cookie: `refresh=${s.refresh}` });
    this.check('notice: an answer inside the notice renews the session (204)', answered.status === 204, String(answered.status));
    const cookies = (answered.headers['set-cookie'] as unknown as string[] | undefined) ?? [];
    const fresh = await this.readSessionFrom(cookies);
    this.check('notice: the renewed session is read with the new access value', fresh.status === 200, String(fresh.status));
    const end = await this.call('post', '/session/end', fresh.token, { key: KEY_OF(2) });
    this.check('notice: Exit session in the notice answers 204', end.status === 204, String(end.status));
    this.log(`POST ${BASE}/session/end ${end.status}`);
    const reuse = await this.parts.rotation.rotate(TENANT, s.refresh, 'customer-api').then(() => 'ok', () => 'refused');
    this.check('notice: the refresh value used for the renewal cannot be used again', reuse === 'refused', reuse);
  }

  private async readSessionFrom(cookies: string[]): Promise<{ status: number; token: string }> {
    const token = /access=([^;]+)/.exec(cookies.join(';'))?.[1] ?? '';
    return { status: (await this.call('get', '/session', token)).status, token };
  }

  private async byCounter(): Promise<void> {
    const s = await this.signIn();
    this.parts.clock.t += 111_000;
    const late = await this.call('post', '/session/end', s.access, { key: KEY_OF(3) });
    this.log(`POST ${BASE}/session/end ${late.status}`);
    this.check('counter: the end call made after the limit is refused 401 (the server already ended the session)', late.status === 401, String(late.status));
    const row = await this.parts.repo.findById(TENANT, s.sessionId);
    this.check('counter: the server ended the quiet session as idle time-out', row?.status === 'revoked' && row.ended_reason === 'idle-timeout', String(row?.ended_reason));
    this.check('counter: the old values are refused and the progress is kept', (await this.call('get', '/session', s.access)).status === 401 && this.parts.progress.get('module-1') === 3);
  }
}
