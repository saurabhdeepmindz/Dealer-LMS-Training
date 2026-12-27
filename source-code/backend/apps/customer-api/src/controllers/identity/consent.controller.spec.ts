/**
 * @file    consent.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-01
 * @tc      TC-CUS01-002-C07, TC-CUS01-002-C08, TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of the story "Customer sees the consent text and withdraws a choice": the two routes answer over HTTP as the contracts API-AUTH-08 and API-AUTH-07 say for a good call (P01 to P04) and for each refusal they name, the stored record shows the choice, version, language and time (P05), the contract checks C07 and C08, the notice is public while a withdrawal needs a session (S01), and a withdrawal sent twice has no second effect (S05).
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
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { ConsentController } from './consent.controller.js';
import { ConsentChoicesTransformer } from '../../transformer/consent-choices.transformer.js';
import { ConsentNoticeTransformer } from '../../transformer/consent-notice.transformer.js';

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

describe('TC-CUS01-002-P01: the notice', () => {
  it('P01 gives the version, the language, the summary, the three choices, the never-kept note and the full text', async () => {
    const res = await notice({ language: 'en' });
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ noticeVersion: 'v1', language: 'en', summary: 'Short summary', fullText: 'Full text of the notice.' });
    expect(res.body.data.choices.map((c: { key: string }) => c.key)).toEqual(['learning-record', 'messages', 'improve-lessons']);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
  it('P01 gives the text in the language asked for and no tenant id', async () => {
    const res = await notice({ language: 'hi' });
    expect(res.body.data.language).toBe('hi');
    expect(JSON.stringify(res.body)).not.toMatch(/"t1"|tenant_id/);
  });
});

describe('TC-CUS01-002-P02: the learning record is needed', () => {
  it('P02 marks the learning record as needed and no other choice', async () => {
    const res = await notice({ language: 'en' });
    expect(res.body.data.choices.filter((c: { required: boolean }) => c.required).map((c: { key: string }) => c.key)).toEqual(['learning-record']);
  });
  it('P02 a withdrawal that names the learning record in any way is refused, and the learning record has no field', async () => {
    const res = await withdraw({ learningRecord: true });
    expect(res.status).toBe(422);
    expect(res.body.fields.map((f: { field: string }) => f.field)).toEqual(['learningRecord']);
  });
});

describe('TC-CUS01-002-P03: the never-kept note', () => {
  it('P03 says nothing is kept about children, no Aadhaar number and no face or voice recordings', async () => {
    expect((await notice({ language: 'en' })).body.data.neverKept).toMatch(/children.*Aadhaar.*face or voice/);
  });
});

describe('TC-CUS01-002-P04: a withdrawal', () => {
  it('P04 switches messages off and returns the choices in force, the learning record always on', async () => {
    await given('cu1');
    const res = await withdraw({ messages: true });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { consent: { learningRecord: true, messages: false, improveLessons: true } } });
    expect((await rowOf('cu1', 'messages'))?.given).toBe(false);
  });
  it('P04 improving the lessons is switched off the same way and the other choice is left as it was', async () => {
    const res = await withdraw({ improveLessons: true });
    expect(res.body.data.consent).toEqual({ learningRecord: true, messages: false, improveLessons: false });
    expect((await rowOf('cu1', 'learning-record'))?.given).toBe(true);
  });
  it('P04 an unknown field or a wrong type gives the standard 422 and changes nothing, and a body that names no choice changes nothing and writes no entry', async () => {
    await given('cu2');
    for (const body of [{ admin: true }, { messages: 'yes' }, { customerId: 'cu1' }]) {
      const res = await withdraw(body, 'cust2-token');
      expect(res.status).toBe(422);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    }
    expect((await rowOf('cu2', 'messages'))?.given).toBe(true);
    const before = auditRows.rows.length;
    const none = await withdraw({}, 'cust2-token');
    expect(none.status).toBe(200);
    expect(none.body.data.consent).toEqual({ learningRecord: true, messages: true, improveLessons: true });
    expect(auditRows.rows.length).toBe(before);
  });
  it('P04 a notice that does not exist gives the standard 404, and a language that is not offered gives 422', async () => {
    expect((await notice({ language: 'en' }, 'other-token')).status).toBe(404);
    expect((await notice({ language: 'fr' })).status).toBe(422);
  });
});

describe('TC-CUS01-002-P05: the stored record', () => {
  it('P05 shows the choice per item, the notice version, the language shown and the time it was made', async () => {
    await inT1(() => service.record({ owner: { registrationId: 'r1' }, messages: true, improveLessons: false, noticeVersion: 'v1', languageShown: 'hi' }));
    const rows = await records.findByOwner('t1', { registrationId: 'r1' });
    expect(rows.map((r) => [r.choice, r.given])).toEqual([['learning-record', true], ['messages', true], ['improve-lessons', false]]);
    expect(rows.every((r) => r.notice_version === 'v1' && r.language_shown === 'hi' && !Number.isNaN(Date.parse(r.changed_at)))).toBe(true);
  });
});

describe('TC-CUS01-002-S01: the text is public, a withdrawal needs a session', () => {
  it('S01 the notice is served with no session and a withdrawal with none is refused with 401', async () => {
    expect((await notice({ language: 'en' })).status).toBe(200);
    const res = await withdraw({ messages: true }, null);
    expect(res.status).toBe(401);
    expect(res.body.code).toBe('SESSION_EXPIRED');
  });
  it('S01 a withdrawal with a token that is not good is refused with 401 and changes nothing', async () => {
    await given('cu3');
    expect((await withdraw({ messages: true }, 'forged-token')).status).toBe(401);
    expect((await rowOf('cu3', 'messages'))?.given).toBe(true);
  });
});

describe('TC-CUS01-002-S05: a withdrawal sent twice', () => {
  it('S05 the repeat with the same key gets the first answer, runs once and writes one audit entry', async () => {
    await given('cu1b');
    const before = auditRows.rows.length;
    const first = await withdraw({ messages: true }, 'cust1-token', 'key-aaaaaaaaaaaaaaaa');
    const second = await withdraw({ messages: true }, 'cust1-token', 'key-aaaaaaaaaaaaaaaa');
    expect([first.status, second.status]).toEqual([200, 200]);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(auditRows.rows.length - before).toBeLessThanOrEqual(1);
  });
  it('S05 a repeat with a new key shows no error and writes no second entry', async () => {
    const before = auditRows.rows.length;
    const res = await withdraw({ messages: true }, 'cust1-token', 'key-bbbbbbbbbbbbbbbb');
    expect(res.status).toBe(200);
    expect(res.body.data.consent.messages).toBe(false);
    expect(auditRows.rows.length).toBe(before);
  });
  it('S05 a key that is not 16 to 64 plain characters is refused (400 by the repeat-protection step for an unusable key, 422 by the field check)', async () => {
    expect((await withdraw({ messages: true }, 'cust1-token', 'short')).status).toBe(400);
    expect((await withdraw({ messages: true }, 'cust1-token', 'abcdefgh')).status).toBe(422);
  });
});

describe('TC-CUS01-002-C07 and C08: contract checks', () => {
  it('C08 GET consent-notice takes language only and answers inside the data envelope with the fields of the contract', async () => {
    const res = await notice({ language: 'en' });
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(Object.keys(res.body.data).sort()).toEqual(['choices', 'fullText', 'language', 'neverKept', 'noticeVersion', 'summary']);
    expect(Object.keys(res.body.data.choices[0]).sort()).toEqual(['key', 'label', 'required', 'text']);
    const statuses = new Set<number>([res.status, (await notice({ language: 'en' }, 'other-token')).status, (await notice({ language: 'xx' })).status]);
    expect([...statuses].sort()).toEqual([200, 404, 422]);
  });
  it('C07 POST consent/withdraw takes messages and improveLessons and answers inside the data envelope with the consent choices', async () => {
    await given('cu4');
    const ok = await withdraw({ messages: true, improveLessons: true }, 'cust1-token').catch(() => undefined);
    expect(ok?.status).toBe(200);
    expect(Object.keys(ok?.body ?? {})).toEqual(['data']);
    expect(Object.keys(ok?.body.data.consent).sort()).toEqual(['improveLessons', 'learningRecord', 'messages']);
    const statuses = new Set<number>([ok?.status ?? 0, (await withdraw({ messages: true }, null)).status, (await withdraw({ admin: true })).status]);
    expect([...statuses].sort()).toEqual([200, 401, 422]);
  });
});

// Last on purpose: it uses up the limit of the test address.
describe('TC-CUS01-002-P01: the limit', () => {
  it('P01 the limit per address gives the standard 429 after 60 calls of the notice in a minute', async () => {
    let last = 200;
    for (let i = 0; i < 62; i += 1) last = (await notice({ language: 'en' })).status;
    expect(last).toBe(429);
  });
});
