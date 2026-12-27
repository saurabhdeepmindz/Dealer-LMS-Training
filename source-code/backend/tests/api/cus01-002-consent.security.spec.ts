/**
 * @file    cus01-002-consent.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-01
 * @tc      TC-CUS01-002-S01, TC-CUS01-002-S02, TC-CUS01-002-S03, TC-CUS01-002-S04, TC-CUS01-002-S05, TC-CUS01-002-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the six security tests of the story "Customer sees the consent text and withdraws a choice", run over HTTP against the built routes with the global guards, the repeat-protection interceptor, the standard error filter and the in-memory stand-ins for the notice, the records and the dealer token. Results go to docs/releases/R3/sprints/S06/test-results/security/.
 */
import 'reflect-metadata';
import type { CallHandler, ExecutionContext, INestApplication, NestInterceptor } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { from, switchMap, Observable } from 'rxjs';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { ConsentChoicePolicy, ConsentNotice, ConsentService, InMemoryConsentNoticeRepository, InMemoryConsentRecordRepository, InMemoryDealerTokenVerifier, InMemoryTenantSettings, InvalidDealerTokenException, NoticeTextCleaner, SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { ConsentController } from '../../apps/customer-api/src/controllers/identity/consent.controller.js';
import { ConsentChoicesTransformer } from '../../apps/customer-api/src/transformer/consent-choices.transformer.js';
import { ConsentNoticeTransformer } from '../../apps/customer-api/src/transformer/consent-notice.transformer.js';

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

/** The guards the customer app runs globally: the limit first, then the route guard with the written public list. */
export const buildGuards = () => {
  const rights = new InMemoryRolePermissionReader();
  rights.seed('t1', 'cu1', ['customer.consent.withdraw']);
  rights.seed('t1', 'cu2', ['customer.consent.withdraw']);
  const repo = new InMemoryAuditEntryRepository();
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), repo, new LogMasker(), () => Date.parse('2026-12-27T10:00:00.000Z') + (n += 1), () => `e-${n}`);
  const routeGuard = new RouteGuard(
    { async verify(token: string) { const who = ({ 'cust1-token': 'cu1', 'cust2-token': 'cu2' } as Record<string, string>)[token]; if (!who) throw new SessionExpiredException(); return { userId: who, tenantId: 't1', unitId: 'd1' }; } },
    new PermissionResolver(rights), new PublicRouteList(PublicRoutes), audit,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 1000, windowSeconds: 60 });
  return { routeGuard, rateGuard, audit: repo, writer: audit };
};

const tenantContext = new TenantContext();
const tokens = new InMemoryDealerTokenVerifier();
const notices = new InMemoryConsentNoticeRepository();
const records = new InMemoryConsentRecordRepository();
const bodies = new Map<string, unknown>();
const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
let app: INestApplication;
let auditRows: InMemoryAuditEntryRepository;

/** Stand-in for the platform step that sets the tenant: a verified caller uses its own tenant, a public call uses the signed dealer token. */
class TenantStandIn implements NestInterceptor {
  private readonly forCaller = new TenantContextInterceptor(tenantContext);
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest<{ caller?: unknown; headers: Record<string, string | undefined> }>();
    if (req.caller) return this.forCaller.intercept(context, next);
    return from(tokens.verify(String(req.headers['x-dealer-token'] ?? ''))).pipe(switchMap((answer) => {
      if (!answer) throw new InvalidDealerTokenException();
      return new Observable<unknown>((sub) => { const inner = tenantContext.run({ tenantId: answer.tenantId }, () => next.handle().subscribe(sub)); return () => inner.unsubscribe(); });
    }));
  }
}

const choices = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed to show progress.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders.' },
  { key: 'improve-lessons', required: false, label: 'Improve the lessons', text: 'Better lessons.' },
];
const noticeRow = (language: string, over: Record<string, unknown> = {}) => ConsentNotice.from({
  id: `n-${language}`, tenant_id: 't1', language, version: 'v1', summary: 'Short summary', choices, never_kept_note: 'Nothing about children, no Aadhaar number, no face or voice recordings.',
  full_text: 'Full text of the notice.', published_at: '2026-12-01T00:00:00.000Z', ...over,
} as never);
const inT1 = <T,>(work: () => Promise<T>): Promise<T> => tenantContext.run({ tenantId: 't1' }, work);
const given = async (customerId: string) => { for (let i = records.rows.length - 1; i >= 0; i -= 1) if (records.rows[i]!.customer_id === customerId) records.rows.splice(i, 1); await inT1(() => service.record({ owner: { customerId }, messages: true, improveLessons: true, noticeVersion: 'v1', languageShown: 'en' })); };

let service: ConsentService;
beforeAll(async () => {
  const settings = new InMemoryTenantSettings();
  settings.seed('t1', { look: { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] } });
  tokens.seed('good-token', { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
  tokens.seed('other-token', { tenantId: 't2', dealerId: 'd9', dealerName: 'Far Motors', dealerActive: true });
  notices.add(noticeRow('en'));
  notices.add(noticeRow('hi', { summary: 'Chhota saar <script>alert(1)</script>', version: 'v1' }));
  const { routeGuard, rateGuard, audit, writer } = buildGuards();
  auditRows = audit;
  let n = 0;
  service = new ConsentService({
    notices, records, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings, tenant: tenantContext,
    tx: { run: async (work) => work({} as never) }, audit: writer, now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `c-${(n += 1)}`,
  });
  const moduleRef = await Test.createTestingModule({
    controllers: [ConsentController],
    providers: [{ provide: ConsentService, useValue: service }, { provide: ConsentNoticeTransformer, useValue: new ConsentNoticeTransformer() }, { provide: ConsentChoicesTransformer, useValue: new ConsentChoicesTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantStandIn(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => Date.parse('2026-12-27T10:00:00.000Z') }));
  await app.init();
});
afterAll(async () => app?.close());

const BASE = '/api/customer/v1/auth';
const notice = (q: Record<string, string> = {}, token = 'good-token') => request(app.getHttpServer()).get(`${BASE}/consent-notice`).set('x-dealer-token', token).query(q);
const withdraw = (body: unknown, who: string | null = 'cust1-token', key?: string) => {
  let r = request(app.getHttpServer()).post(`${BASE}/consent/withdraw`);
  if (who) r = r.set('Authorization', `Bearer ${who}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send(body as object);
};
const rowOf = async (customerId: string, choice: string) => (await records.findByOwner('t1', { customerId })).find((r) => r.choice === choice);

describe('US-CUS01-002 security tests', () => {
  /**
   * @tc TC-CUS01-002-S01
   * @ac AC-US-CUS01-002-06
   * @owasp AC-SEC-CUS-03-01
   * Given no session, when the consent text is read it is served, and when a withdrawal is sent it is refused.
   */
  it('TC-CUS01-002-S01 the consent text is public while a withdrawal without a valid session is refused', async () => {
    expect((await notice({ language: 'en' })).status).toBe(200);
    for (const who of [null, 'forged-token', '']) {
      const res = await withdraw({ messages: true }, who);
      expect(res.status).toBe(401);
      expect(res.body.code).toBe('SESSION_EXPIRED');
    }
    expect(PublicRoutes.some((r) => r.method === 'POST' && r.path.endsWith('/consent/withdraw'))).toBe(false);
  });

  /**
   * @tc TC-CUS01-002-S02
   * @ac AC-US-CUS01-002-07
   * @owasp AC-SEC-CUS-03-02
   * Given a customer who names the record of another customer, when a withdrawal is sent, then it is refused and no record changes.
   */
  it('TC-CUS01-002-S02 a withdrawal for another customer record is refused and no record changes', async () => {
    await given('cu1');
    await given('cu2');
    for (const body of [{ messages: true, customerId: 'cu1' }, { messages: true, ownerId: 'cu1' }, { messages: true, registrationId: 'r1' }]) {
      const res = await withdraw(body, 'cust2-token');
      expect(res.status).toBe(422);
    }
    expect((await rowOf('cu1', 'messages'))?.given).toBe(true);
    expect((await rowOf('cu2', 'messages'))?.given).toBe(true);
    expect((await withdraw({ messages: true }, 'cust2-token')).status).toBe(200);
    expect((await rowOf('cu1', 'messages'))?.given).toBe(true);
    expect((await rowOf('cu2', 'messages'))?.given).toBe(false);
    await expect(inT1(() => service.withdraw({ callerId: 'cu2', ownerId: 'cu1', choices: ['messages'] }))).rejects.toMatchObject({ status: 403 });
  });

  /**
   * @tc TC-CUS01-002-S03
   * @ac AC-US-CUS01-002-08
   * @owasp AC-SEC-CUS-03-03
   * Given a choice is given or withdrawn, then an audit entry holds who, what, when and result, and the chain shows any change.
   */
  it('TC-CUS01-002-S03 every consent choice and withdrawal writes an audit entry that cannot be changed', async () => {
    await inT1(() => service.record({ owner: { registrationId: 'r9' }, messages: true, improveLessons: true, noticeVersion: 'v1', languageShown: 'en' }));
    await given('cu5');
    const before = auditRows.rows.length;
    await withdraw({ improveLessons: true }, 'cust1-token');
    const rows = auditRows.rows.filter((r) => r.tenant_id === 't1');
    expect(auditRows.rows.length).toBe(before + 1);
    expect(rows.some((r) => /consent given/.test(r.what))).toBe(true);
    const mine = rows.filter((r) => /consent withdrawn/.test(r.what));
    expect(mine.length).toBeGreaterThan(0);
    expect(mine.at(-1)?.what).toMatch(/consent withdrawn: improve-lessons/);
    rows.forEach((r, i) => { if (i > 0) expect(r.prev_hash).toBe(rows[i - 1]!.hash); });
    expect(Object.keys(auditRows).filter((k) => /update|delete|remove/i.test(k))).toEqual([]);
  });

  /**
   * @tc TC-CUS01-002-S04
   * @ac AC-US-CUS01-002-09
   * @owasp AC-SEC-CUS-03-04
   * Given a response or the audit entry, then the consent record is left out unless the owner asks, and no mobile number or name is written.
   */
  it('TC-CUS01-002-S04 consent records are masked or left out of responses and logs unless the owner asks', async () => {
    await given('cu1');
    const res = await withdraw({ messages: true }, 'cust1-token');
    const text = JSON.stringify(res.body);
    expect(Object.keys(res.body.data.consent).sort()).toEqual(['improveLessons', 'learningRecord', 'messages']);
    expect(text).not.toMatch(/customer_id|tenant_id|notice_version|language_shown|changed_at|"cu1"|"t1"|id"/);
    expect(JSON.stringify(auditRows.rows)).not.toMatch(/\b\d{10}\b|@/);
  });

  /**
   * @tc TC-CUS01-002-S05
   * @ac AC-US-CUS01-002-10
   * @owasp AC-SEC-CUS-03-05
   * Given a withdrawal sent twice, then the second has no new effect and shows no error.
   */
  it('TC-CUS01-002-S05 a withdrawal sent twice has no second effect and shows no error', async () => {
    await given('cu1');
    const first = await withdraw({ messages: true }, 'cust1-token', 'sec-key-aaaaaaaaaaaa');
    const before = auditRows.rows.length;
    const second = await withdraw({ messages: true }, 'cust1-token', 'sec-key-aaaaaaaaaaaa');
    const third = await withdraw({ messages: true }, 'cust1-token', 'sec-key-bbbbbbbbbbbb');
    expect([first.status, second.status, third.status]).toEqual([200, 200, 200]);
    expect(second.body).toEqual(first.body);
    expect(third.body).toEqual(first.body);
    expect(auditRows.rows.length).toBe(before);
  });

  /**
   * @tc TC-CUS01-002-S06
   * @ac AC-US-CUS01-002-11
   * @owasp AC-SEC-CUS-03-06
   * Given consent text with markup or script, when the notice is read, then it comes back as plain text.
   */
  it('TC-CUS01-002-S06 consent text with markup or script is returned as plain text', async () => {
    const res = await notice({ language: 'hi' });
    expect(res.status).toBe(200);
    const text = JSON.stringify(res.body);
    expect(text).not.toMatch(/<|>|script|alert\(1\)/);
    expect(res.body.data.summary).toBe('Chhota saar');
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});
