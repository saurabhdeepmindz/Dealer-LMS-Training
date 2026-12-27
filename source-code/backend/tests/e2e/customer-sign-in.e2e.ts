/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/e2e/customer-sign-in.e2e.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-11
 * @story US-CUS01-005
 * @contract WF-02 to WF-04
 * @slice 5  @action new  @kind test
 */
import 'reflect-metadata';
import type { CallHandler, ExecutionContext, INestApplication, NestInterceptor } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { from, Observable, switchMap } from 'rxjs';
import request from 'supertest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { HmacSigner, LogMasker, SecureRandom, TokenFactory } from '@libs/common';
import { AccessTokenService, IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, SessionEnd, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { InMemoryOutboxEntryRepository, OutboxWriter, TenantContext } from '@libs/database';
import {
  CodeAttemptsPolicy, CodeVerificationService, ConsentChoicePolicy, ConsentNotice, ConsentService, CustomerIdGenerator, CustomerProvisioner, CustomerSessionService, EntryResolver,
  InMemoryConsentNoticeRepository, InMemoryConsentRecordRepository, InMemoryCustomerRepository, InMemoryDealerTokenVerifier, InMemoryKioskRegistration, InMemoryOneTimeCodeRepository,
  InMemoryRegistrationRepository, InMemorySessionRepository, InMemoryTenantSettings, MobileLookupHasher, MobileMasker, MobileNumberPolicy, NoticeTextCleaner,
  OneTimeCodeHasher, OneTimeCodeService, PublicTenantResolver, RegistrationHandle, RegistrationService, SessionService,
} from '@libs/identity';
import { CachePort, FieldCipher } from '@libs/infrastructure';
import { InMemoryTextMessage, OutboxDispatcher, RetryPolicy, SmsSendJob, SmsTemplate } from '@libs/messaging';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, SessionCookieWriter } from '@libs/security';
import { OutboxProcessor } from '../../apps/background-worker/src/processors/outbox.processor.js';
import { OneTimeCodeConfig } from '../../config/one-time-code.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { ConsentController } from '../../apps/customer-api/src/controllers/identity/consent.controller.js';
import { EntryController } from '../../apps/customer-api/src/controllers/identity/entry.controller.js';
import { OneTimeCodeController } from '../../apps/customer-api/src/controllers/identity/one-time-code.controller.js';
import { RegistrationController } from '../../apps/customer-api/src/controllers/identity/registration.controller.js';
import { SignInController } from '../../apps/customer-api/src/controllers/identity/sign-in.controller.js';
import { CodeRequestTransformer } from '../../apps/customer-api/src/transformer/code-request.transformer.js';
import { ConsentChoicesTransformer } from '../../apps/customer-api/src/transformer/consent-choices.transformer.js';
import { ConsentNoticeTransformer } from '../../apps/customer-api/src/transformer/consent-notice.transformer.js';
import { CustomerSessionTransformer } from '../../apps/customer-api/src/transformer/customer-session.transformer.js';
import { EntryTransformer } from '../../apps/customer-api/src/transformer/entry.transformer.js';
import { RegistrationTransformer } from '../../apps/customer-api/src/transformer/registration.transformer.js';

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

/** A control taken out on purpose, to show that the walk notices: the lock after the tries, or the life of the code. */
export type Weakening = 'no-lock' | 'no-expiry';

const TENANT = '11111111-2222-3333-4444-555555555555';
const START = Date.parse('2027-01-10T10:00:00.000Z');
const KEYS = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const SILENT = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const BASE = '/api/customer/v1/auth';
const LOOK = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] };
const CHOICES = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders.' },
  { key: 'improve-lessons', required: false, label: 'Improve', text: 'Better.' },
];

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

/** Stand-in for the platform request step on a public route: the tenant from the signed registration handle or the signed dealer token, and an anonymous caller so repeat protection applies. */
class PublicStepStandIn implements NestInterceptor {
  constructor(private readonly tokens: InMemoryDealerTokenVerifier, private readonly tenant: TenantContext) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest<{ caller?: unknown; body?: { registrationId?: unknown; dealerToken?: unknown }; query?: { dealerToken?: unknown }; headers: Record<string, string | undefined> }>();
    const handle = req.body?.registrationId;
    const token = req.body?.dealerToken ?? req.query?.dealerToken ?? req.headers['x-dealer-token'];
    const run = (tenantId: string): Observable<unknown> => {
      req.caller = { tenantId, userId: 'anonymous' };
      return new Observable<unknown>((sub) => { const inner = this.tenant.run({ tenantId }, () => next.handle().subscribe(sub)); return () => inner.unsubscribe(); });
    };
    if (typeof handle === 'string' && /^[0-9a-f-]{36}\./.test(handle)) return run(handle.split('.')[0] as string);
    if (typeof token !== 'string') return next.handle();
    return from(this.tokens.verify(token).catch(() => null)).pipe(switchMap((answer) => (answer ? run(answer.tenantId) : next.handle())));
  }
}

/**
 * CustomerSignInJourney: walkThrough. End-to-end walk of the sign-in on the kiosk and the phone (workflows WF-02 to WF-04).
 * In plain words: builds the whole customer sign-in with the real classes of EPIC-CUS-01 and the platform (guards, error filter,
 * repeat protection, outbox, worker pass, send job, session, cookies), with stand-ins only for the outside world (data store, cache,
 * text message connector, key service), and walks it through the HTTP routes: entry with a dealer token, consent notice, register,
 * request code, the text message kept by InMemoryTextMessage, verify, session cookies; then the same number on a second device
 * (same Customer ID, new session); then an already registered number, an expired code, a wrong code and a lock after the limit, and
 * checks that no answer shows the correct code or whether an account exists. The report names each step. A control taken out on
 * purpose (`weaken`) must make the report fail, which shows the walk is not empty.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow WF-02, WF-03, WF-04 | frd FR-009.2 | contract API-AUTH-01 to API-AUTH-03, API-AUTH-08, API-AUTH-09 | subtask ST-CUS01-005-BE-11
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-11
 * @contract WF-02 to WF-04
 * @dependencies InMemoryTextMessage (ST-CUS01-011-BE-03); Customer (ST-CUS01-003-BE-10)
 */
export class CustomerSignInJourney {
  private readonly steps: JourneyStep[] = [];
  private constructor(
    private readonly app: INestApplication,
    private readonly parts: {
      readonly clock: { t: number };
      readonly cache: MemoryCache;
      readonly sms: InMemoryTextMessage;
      readonly pass: () => Promise<unknown>;
      readonly customers: InMemoryCustomerRepository;
      readonly sessions: InMemorySessionRepository;
      readonly codes: InMemoryOneTimeCodeRepository;
    },
  ) {}

  static async create(weaken?: Weakening): Promise<CustomerSignInJourney> {
    const a = buildStores();
    const s = buildSession(a, weaken);
    const v = buildServices(a, s);
    const app = await buildApp(a, s, v);
    return new CustomerSignInJourney(app, { clock: a.clock, cache: a.cache, sms: a.sms, pass: async () => { a.clock.t += 10_000; return v.processor.run(); }, customers: a.customers, sessions: a.sessionsRepo, codes: a.codes });
  }

  async close(): Promise<void> {
    await this.app.close();
  }

  async walkThrough(): Promise<JourneyReport> {
    this.steps.length = 0;
    const kiosk = await this.firstSignIn();
    await this.secondDevice(kiosk.customerId);
    await this.refusals();
    return { ok: this.steps.every((s) => s.ok), steps: [...this.steps] };
  }

  private check(name: string, ok: boolean, detail?: string): void {
    this.steps.push({ name, ok, ...(detail && !ok ? { detail } : {}) });
  }

  /** A minute and more passes: the counters of the limits start again and the clock moves on. */
  private advance(seconds: number): void {
    this.parts.clock.t += seconds * 1000;
    this.parts.cache.counts.clear();
  }

  private call(method: 'get' | 'post', path: string, key?: string) {
    const r = request(this.app.getHttpServer())[method](`${BASE}${path}`);
    return key ? r.set('Idempotency-Key', key) : r;
  }

  private key = 0;
  private fresh(): string {
    return `journey-key-${String((this.key += 1)).padStart(12, '0')}`;
  }

  private async register(token: string, mobile: string): Promise<{ status: number; handle: string; already: boolean }> {
    const res = await this.call('post', '/register', this.fresh()).send({ name: 'Asha Verma', mobile, dealerToken: token, consent: { learningRecord: true, messages: true, improveLessons: false } });
    return { status: res.status, handle: res.body?.data?.registrationId ?? '', already: res.body?.data?.alreadyRegistered === true };
  }

  private async requestCode(handle: string): Promise<{ status: number; body: Record<string, unknown> }> {
    const res = await this.call('post', '/code/request', this.fresh()).send({ registrationId: handle });
    await this.parts.pass();
    return { status: res.status, body: res.body };
  }

  private lastCode(): string {
    return /is ([0-9]{6})\./.exec(this.parts.sms.sent.at(-1)?.text ?? '')?.[1] ?? '';
  }

  private verify(handle: string, code: string) {
    return this.call('post', '/code/verify', this.fresh()).send({ registrationId: handle, code });
  }

  private async firstSignIn(): Promise<{ customerId: string; refresh: string }> {
    const entry = await this.call('get', '/entry').query({ dealerToken: 'kiosk-token-001' });
    this.check('entry: a dealer token opens the welcome with the look and the dealer name', entry.status === 200 && entry.body.data?.state === 'ACTIVE' && entry.body.data?.dealer?.name === 'North Motors');
    const notice = await this.call('get', '/consent-notice').set('x-dealer-token', 'kiosk-token-001');
    this.check('consent notice: the three choices and the never-kept note', notice.status === 200 && JSON.stringify(notice.body).includes('learning-record') && JSON.stringify(notice.body).includes('Aadhaar'));
    const reg = await this.register('kiosk-token-001', '9876543210');
    this.check('register: 201 with a registration id, not yet a customer', reg.status === 201 && reg.handle.split('.').length === 3 && !reg.already && this.parts.customers.rows.length === 0);
    const asked = await this.requestCode(reg.handle);
    this.check('request code: the wait and the masked number, one text message kept by the stand-in', asked.status === 200 && JSON.stringify(asked.body) === JSON.stringify({ data: { resendAfterSeconds: 30, maskedMobile: '+91 98XXXX3210' } }) && this.parts.sms.sent.length === 1);
    const code = this.lastCode();
    const ok = await this.verify(reg.handle, code);
    const cookies = (ok.headers['set-cookie'] as unknown as string[] | undefined) ?? [];
    this.check('verify: 200 with the customer, session cookies http-only, secure and same-site, no store', ok.status === 200 && /^CU-/.test(ok.body.data?.customerId ?? '') && ok.body.data?.returning === false && cookies.length === 2 && cookies.every((c) => /HttpOnly/.test(c) && /Secure/.test(c) && /SameSite=Strict/.test(c)) && ok.headers['cache-control'] === 'no-store');
    const refresh = cookies.find((c) => c.startsWith('cust_refresh='))?.split(';')[0] ?? '';
    this.check('the customer exists once and one session is active', this.parts.customers.rows.length === 1 && this.parts.sessions.rows.size === 1);
    return { customerId: ok.body.data?.customerId ?? '', refresh };
  }

  private async secondDevice(customerId: string): Promise<void> {
    this.advance(60);
    const reg = await this.register('phone-token-001', '9876543210');
    this.check('second device, same number: register answers alreadyRegistered', reg.status === 201 && reg.already);
    await this.requestCode(reg.handle);
    const ok = await this.verify(reg.handle, this.lastCode());
    const cookies = (ok.headers['set-cookie'] as unknown as string[] | undefined) ?? [];
    this.check('second device: the same Customer ID, returning, a new session value', ok.status === 200 && ok.body.data?.customerId === customerId && ok.body.data?.returning === true && cookies.length === 2 && this.parts.customers.rows.length === 1 && this.parts.sessions.rows.size === 2);
    this.advance(60);
    const old = await this.verify(reg.handle, this.lastCode());
    this.check('a code that was used once is refused as a wrong code', old.status === 401 && old.body.code === 'CODE_WRONG');
  }

  private async refusals(): Promise<void> {
    const seen: string[] = [];
    this.advance(60);
    const reg = await this.register('phone-token-001', '9876543210');
    await this.requestCode(reg.handle);
    const code = this.lastCode();
    this.advance(301);
    const expired = await this.verify(reg.handle, code);
    seen.push(JSON.stringify(expired.body));
    this.check('an old code answers CODE_EXPIRED', expired.status === 410 && expired.body.code === 'CODE_EXPIRED');
    this.advance(60);
    await this.requestCode(reg.handle);
    const right = this.lastCode();
    const wrong = right === '000000' ? '111111' : '000000';
    const first = await this.verify(reg.handle, wrong);
    seen.push(JSON.stringify(first.body));
    this.check('a wrong code answers CODE_WRONG with the tries left', first.status === 401 && first.body.code === 'CODE_WRONG' && first.body.fields?.[0]?.message === '4');
    let last = first;
    for (let i = 0; i < 4; i += 1) { last = await this.verify(reg.handle, wrong); seen.push(JSON.stringify(last.body)); }
    this.check('five wrong tries lock the code: CODE_LOCKED with lockedUntil', last.status === 423 && last.body.code === 'CODE_LOCKED' && last.body.fields?.[0]?.field === 'lockedUntil');
    const after = await this.verify(reg.handle, right);
    seen.push(JSON.stringify(after.body));
    this.check('the right code is refused after the lock', after.status === 423 && after.body.code === 'CODE_LOCKED');
    const text = seen.join(' ');
    this.check('no refusal shows the correct code or whether an account exists', !text.includes(right) && !/account|exist|registered|CU-/i.test(text));
  }
}

/** Stores, tokens, notice and the connector stand-in: everything outside the code under test. */
function buildStores(): any {
    const clock = { t: START };
    const cache = new MemoryCache();
    const tenant = new TenantContext();
    const tokens = new InMemoryDealerTokenVerifier();
    tokens.seed('kiosk-token-001', { tenantId: TENANT, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true, kioskId: 'k1' });
    tokens.seed('phone-token-001', { tenantId: TENANT, dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
    const tenantSettings = new InMemoryTenantSettings();
    tenantSettings.seed(TENANT, { look: LOOK });
    const notices = new InMemoryConsentNoticeRepository();
    for (const language of ['en', 'hi']) notices.add(ConsentNotice.from({ id: `n-${language}`, tenant_id: TENANT, language, version: 'v1', summary: 'Short summary', choices: CHOICES, never_kept_note: 'Nothing about children, no Aadhaar number, no face or voice recordings.', full_text: 'Full text', published_at: '2026-12-01T00:00:00.000Z' } as never));
    const records = new InMemoryConsentRecordRepository();
    const registrations = new InMemoryRegistrationRepository();
    const customers = new InMemoryCustomerRepository();
    const codes = new InMemoryOneTimeCodeRepository();
    const sessionsRepo = new InMemorySessionRepository();
    const outboxRepo = new InMemoryOutboxEntryRepository();
    const sms = new InMemoryTextMessage();
    sms.seed({ tenantId: TENANT, configured: true });
    const cipher = new FieldCipher(KEYS);
    const handles = new RegistrationHandle(new TokenFactory(new SecureRandom(), KEYS), new HmacSigner(KEYS));
    let n = 0;
    const bump = (): number => (n += 1);
    const id = (prefix: string): string => `${prefix}-${bump()}`;
  return { clock, cache, tenant, tokens, tenantSettings, notices, records, registrations, customers, codes, sessionsRepo, outboxRepo, sms, cipher, handles, id, bump };
}

/** Audit, settings, the session pieces and the transaction stand-in. */
function buildSession(a: ReturnType<typeof buildStores>, weaken?: Weakening): any {
  const { clock, cache, outboxRepo, sessionsRepo, id, bump } = a;
    const auditRepo = new InMemoryAuditEntryRepository();
    const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher({ async getKey() { return Buffer.alloc(32, 2); } }), auditRepo, new LogMasker(), () => clock.t + bump(), () => id('e'));
    const events: string[] = [];
    const settings = new OneTimeCodeConfig(weaken === 'no-lock' ? { OTC_MAX_TRIES: '10' } : weaken === 'no-expiry' ? { OTC_LIFE_SECONDS: '3600' } : {}).values();
    const accessTokens = new AccessTokenService(KEYS, () => clock.t, { accessTokenSeconds: 900 });
    const ender = new SessionEnd(sessionsRepo, { record: async (e) => { await audit.record({ ...e, kind: 'action' } as never); } }, { run: (work) => work() });
    const sessionService = new SessionService(sessionsRepo, { async create() { const v = id('refresh'); return { value: v, stored: String(bump()).padStart(64, '0') }; } }, accessTokens, ender, () => clock.t, { idleSeconds: 90, absoluteSeconds: 28800 });
    const flags = { secure: true, httpOnly: true, sameSite: 'strict' as const };
    const customerSession = new CustomerSessionService({ sessions: sessionService, ender, accessCookie: new SessionCookieWriter(flags, { name: 'cust_access' }), refreshCookie: new SessionCookieWriter(flags, { name: 'cust_refresh' }), settings: { async read() { return { idleSeconds: 90, noticeSeconds: 20 }; } } });
    const tx = { run: async <T,>(work: (trx: never) => Promise<T>): Promise<T> => { try { const r = await work({ query: async () => ({ rows: [], rowCount: 0 }) } as never); outboxRepo.commit(); return r; } catch (e) { outboxRepo.discard(); throw e; } } };
    const sink = { emit: (kind: string) => { events.push(kind); } };
  return { ...a, audit, events, settings, accessTokens, customerSession, tx, sink };
}

/** The services of the epic and the worker pass, built from the real classes. */
function buildServices(a: ReturnType<typeof buildStores>, s: ReturnType<typeof buildSession>): any {
  const { clock, cache, tenant, tokens, tenantSettings, notices, records, registrations, customers, codes, outboxRepo, sms, cipher, handles, id } = a;
  const { audit, settings, customerSession, tx, sink } = s;
  const verifySettings = { maxTries: settings.maxTries, lockSeconds: settings.lockSeconds, alertAfterTries: 3 };
    const consent = new ConsentService({ notices, records, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings: tenantSettings, tenant, tx: tx as never, audit, now: () => clock.t, newId: () => id('c') });
    const registration = new RegistrationService({
      resolver: new PublicTenantResolver({ tokens, handles, routes: PublicRoutes, audit, events: sink }), policy: new MobileNumberPolicy(), hasher: new MobileLookupHasher(new HmacSigner(KEYS)), customers, registrations, cipher, handles, consent, tenant,
      tx: tx as never, audit, now: () => clock.t, newId: () => id('r'),
    });
    const attempts = new CodeAttemptsPolicy({ settings, limiter: new RateLimiter(cache), codes, now: () => clock.t });
    const codeService = new OneTimeCodeService({
      handles, registrations, connector: sms, attempts, random: new SecureRandom(), hasher: new OneTimeCodeHasher(new HmacSigner(KEYS)), codes, cipher, outbox: new OutboxWriter(outboxRepo, tenant, () => clock.t, () => id('ob')),
      masker: new MobileMasker(), tenant, tx: tx as never, audit, events: sink, settings, now: () => clock.t, newId: () => id('oc'),
    });
    const verification = new CodeVerificationService({
      handles, registrations, codes, hasher: new OneTimeCodeHasher(new HmacSigner(KEYS)), attempts, cipher, tenant, tx: tx as never, audit, events: sink, settings: verifySettings, now: () => clock.t,
      provisioner: new CustomerProvisioner({ customers, consents: records, ids: new CustomerIdGenerator(new SecureRandom()), newId: () => id('cu'), now: () => clock.t }), sessions: customerSession,
    });
    const dispatcher = new OutboxDispatcher();
    new SmsSendJob({ cipher, template: new SmsTemplate(), port: sms, codes, events: sink, logger: { error: () => undefined }, settings: { programmeName: LOOK.programmeName, lifeMinutes: Math.floor(settings.lifeSeconds / 60) } }).register(dispatcher);
    const processor = new OutboxProcessor({ repository: outboxRepo, dispatcher, retry: new RetryPolicy({ maxAttempts: 3, baseDelayMs: 1000, maxDelayMs: 8000 }), events: sink, batchSize: 10, leaseSeconds: 60, now: () => new Date(clock.t) });
  return { consent, registration, codeService, verification, processor };
}

/** The application: the five controllers, the global guards, the error filter, the security headers and the repeat protection. */
async function buildApp(a: ReturnType<typeof buildStores>, s: ReturnType<typeof buildSession>, v: ReturnType<typeof buildServices>): Promise<INestApplication> {
  const { clock, cache, tenant, tokens, tenantSettings } = a;
  const { audit, accessTokens, sink } = s;
  const { consent, registration, codeService, verification } = v;
    const bodies = new Map<string, unknown>();
    const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
    const routeGuard = new RouteGuard({ async verify(token: string, audience: string) { const c = await accessTokens.verify(token, audience); return { userId: c.userId, tenantId: c.tenantId, ...(c.unitId ? { unitId: c.unitId } : {}) }; } }, new PermissionResolver(new InMemoryRolePermissionReader()), new PublicRouteList(PublicRoutes), audit, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 500 }), 'customer-api');
    const moduleRef = await Test.createTestingModule({
      controllers: [EntryController, ConsentController, RegistrationController, OneTimeCodeController, SignInController],
      providers: [
        { provide: EntryResolver, useValue: new EntryResolver({ tokens, settings: tenantSettings, kiosks: new InMemoryKioskRegistration() }) }, { provide: EntryTransformer, useValue: new EntryTransformer() },
        { provide: ConsentService, useValue: consent }, { provide: ConsentNoticeTransformer, useValue: new ConsentNoticeTransformer() }, { provide: ConsentChoicesTransformer, useValue: new ConsentChoicesTransformer() },
        { provide: RegistrationService, useValue: registration }, { provide: RegistrationTransformer, useValue: new RegistrationTransformer() },
        { provide: OneTimeCodeService, useValue: codeService }, { provide: CodeRequestTransformer, useValue: new CodeRequestTransformer() },
        { provide: CodeVerificationService, useValue: verification }, { provide: CustomerSessionTransformer, useValue: new CustomerSessionTransformer() },
        { provide: FailClosedRunner, useValue: new FailClosedRunner(sink, { timeoutMs: 2000 }) },
      ],
    }).compile();
    const app = moduleRef.createNestApplication();
    app.useGlobalFilters(new StandardErrorFilter(SILENT));
    app.useGlobalGuards(new RateLimitGuard(new RateLimiter(cache), { name: 'default', limit: 1000, windowSeconds: 60 }), routeGuard);
    app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new PublicStepStandIn(tokens, tenant), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => clock.t }));
    await app.init();
  return app;
}
