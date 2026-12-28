/**
 * @file    assessment.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-001, US-CUS06-002
 * @subtask ST-CUS06-001-BE-01, ST-CUS06-002-BE-01
 * @tc      TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01, TC-CUS06-007-P07, TC-CUS06-002-C02, TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05, TC-CUS06-007-P01, TC-CUS06-007-P02, TC-CUS06-007-P03, TC-CUS06-007-P04, TC-CUS06-007-P05, TC-CUS06-007-P06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route POST /api/customer/v1/assessment/attempts over HTTP as the contract API-ASM-02 says: the signed-in customer starts an attempt with an Idempotency-Key and gets the drawn questions (text, picture address and options, never a key); a start again closes the old attempt; a limit of tries or a short bank is refused with the standard conflict; more than the stated number of calls is refused. And the route GET /api/customer/v1/assessment/summary over HTTP as the contract API-ASM-01 says: the signed-in customer reads the quiz introduction (the number of questions, the pass mark, the status, the answered and skipped counts of an unsubmitted attempt, the tries left) and never a question or a key. A call without a valid session or without the right is refused with the standard body. The route answers inside the data envelope, is not stored by browsers and is not on the public list.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AssessmentPortStandIns, AssessmentSettingsReader, AttemptSummaryService, AttemptTransitions, InMemoryAssessmentSettingsSource, InMemoryPictureAddress, QuestionPicker, QuizDrawService, RetryPolicy } from '@libs/assessment';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter, StatusTransitionPolicy } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { AssessmentConfig } from '../../../../../config/assessment.js';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { InMemoryQuizAnswerRepository } from '../../../../../libs/assessment/src/repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../../../../../libs/assessment/src/repositories/quiz-attempt/index.js';
import { AttemptSummaryTransformer } from '../../transformer/assessment/attempt-summary.transformer.js';
import { AttemptTransformer } from '../../transformer/assessment/attempt.transformer.js';
import { ASSESSMENT_PICTURE_ADDRESS, ASSESSMENT_START_RATE, ASSESSMENT_TAKE_PERMISSION, AssessmentController } from './assessment.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const events: Array<{ kind: string }> = [];
const audit: Array<{ what: string; actorId?: string }> = [];
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};
const NOW = new Date('2027-01-10T10:00:00.000Z');

let app: INestApplication;
let attempts: InMemoryQuizAttemptRepository;
let answers: InMemoryQuizAnswerRepository;
let settings: InMemoryAssessmentSettingsSource;
let stand: AssessmentPortStandIns;

const seedBank = (tenant: string, n: number, over: Record<string, unknown> = {}) => stand.questionReader().seed(tenant, Array.from({ length: n }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: `l-${(i % 2) + 1}`, vehicleType: 'generic', language: 'en', text: `Text ${i + 1}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: i === 0 ? 'pic-1' : null, rightOption: 1 as const, ...over })));
let idCounter = 0;
const uuid = () => `00000000-0000-4000-8000-${String(++idCounter).padStart(12, '0')}`;

const build = async (): Promise<INestApplication> => {
  attempts = new InMemoryQuizAttemptRepository();
  answers = new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
  settings = new InMemoryAssessmentSettingsSource();
  stand = new AssessmentPortStandIns();
  seedBank('t1', 12);
  seedBank('t2', 12);
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [ASSESSMENT_TAKE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const summary = new AttemptSummaryService({ settings: new AssessmentSettingsReader(settings, new AssessmentConfig({}).defaults()), questions: stand.questionReader(), attempts, answers, retry: new RetryPolicy(), events: { emit: (kind) => { events.push({ kind }); } }, now: () => NOW });
  const draw = new QuizDrawService({
    settings: new AssessmentSettingsReader(settings, new AssessmentConfig({}).defaults()), retry: new RetryPolicy(), questions: stand.questionReader(), picker: new QuestionPicker({ bytes: (n) => Buffer.from(Array.from({ length: n }, (_, i) => (i * 29 + idCounter * 7 + 3) % 256)) }),
    attempts, answers, transaction: { run: (w) => w() }, transitions: new AttemptTransitions(new StatusTransitionPolicy()), audit: { record: async (e) => { audit.push(e as never); } }, newId: uuid, now: () => NOW,
  });
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [AssessmentController],
    providers: [
      { provide: AttemptSummaryService, useValue: summary }, { provide: AttemptSummaryTransformer, useValue: new AttemptSummaryTransformer() },
      { provide: QuizDrawService, useValue: draw }, { provide: AttemptTransformer, useValue: new AttemptTransformer() }, { provide: ASSESSMENT_PICTURE_ADDRESS, useValue: new InMemoryPictureAddress() },
    ],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => NOW.getTime() }));
  await a.init();
  return a;
};

beforeEach(async () => { refusals.length = 0; events.length = 0; audit.length = 0; idCounter = 0; app = await build(); });
afterEach(async () => app?.close());

const attemptRow = (over: Record<string, unknown> = {}) => ({ id: 'a1', tenant_id: 't1', customer_id: 'c1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-10T09:00:00.000Z', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never;
const drawn = (n: number) => ({ id: `w${n}`, tenant_id: 't1', attempt_id: 'a1', question_id: `q-${n}`, question_version: 1, number: n, option_chosen: null, skipped: false, answered_at: null }) as never;
const summaryOf = (token: string | null = 'kiosk-token') => {
  let r = request(app.getHttpServer()).get('/api/customer/v1/assessment/summary');
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
};

describe('TC-CUS06-001-P01: the introduction of a customer with no attempt', () => {
  it('P01 answers 200 {data} with the settings counts, three options and not started, with the browser protections', async () => {
    const res = await summaryOf();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { status: 'NOT_STARTED', questionCount: 10, passMarkPct: 70, optionsPerQuestion: 3, answered: 0, skipped: 0, attemptId: null, triesLimit: null, triesLeft: null, unlimited: true, waitLeftSeconds: 0, canStart: true } });
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });

  it('P02 follows the tenant settings: another number of questions and pass mark', async () => {
    settings.seed('t1', { questionCount: 5, passMarkPct: 60 });
    const res = await summaryOf();
    expect(res.body.data).toMatchObject({ questionCount: 5, passMarkPct: 60 });
  });
});

describe('TC-CUS06-001-P03: an unsubmitted attempt', () => {
  it('P03 says in progress with the answered and skipped counts and the attempt id', async () => {
    await attempts.insert('t1', attemptRow());
    await answers.insertDrawn('t1', [drawn(1), drawn(2), drawn(3)]);
    await answers.upsert('t1', 'a1', 'q-1', 2, NOW.toISOString());
    await answers.upsert('t1', 'a1', 'q-2', null, NOW.toISOString());
    const res = await summaryOf();
    expect(res.body.data).toMatchObject({ status: 'IN_PROGRESS', answered: 1, skipped: 1, attemptId: 'a1' });
  });
});

describe('TC-CUS06-001-P04: a passed customer', () => {
  it('P04 says passed', async () => {
    await attempts.insert('t1', attemptRow({ status: 'passed', submitted_at: '2027-01-10T09:20:00.000Z', correct_count: 8, wrong_count: 2, skipped_count: 0, passed: true }));
    expect((await summaryOf()).body.data.status).toBe('PASSED');
  });
});

describe('TC-CUS06-001-P05 and TC-CUS06-007-P07: a limit of tries reached', () => {
  it('P05 says no tries are left and start is not offered', async () => {
    settings.seed('t1', { triesLimit: 1 });
    await attempts.insert('t1', attemptRow({ status: 'not_passed', submitted_at: '2027-01-10T09:20:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false }));
    const res = await summaryOf();
    expect(res.body.data).toMatchObject({ triesLimit: 1, triesLeft: 0, unlimited: false, canStart: false });
  });
});

describe('TC-CUS06-001-S01: no valid session', () => {
  it('S01 no token and an unknown token are refused 401 with the standard body and no quiz data', async () => {
    for (const token of [null, 'unknown-token']) {
      const res = await summaryOf(token);
      expect(res.status).toBe(401);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
      expect(JSON.stringify(res.body)).not.toMatch(/questionCount|passMark/);
    }
  });

  it('S01 a signed-in caller without the right is refused 403 with a security-log entry', async () => {
    const res = await summaryOf('norights-token');
    expect(res.status).toBe(403);
    expect(refusals.length).toBeGreaterThan(0);
  });

  it('S01 a short question bank is told as the standard 409 with no stack or count, and a security event', async () => {
    seedBank('t1', 4);
    const res = await summaryOf();
    expect(res.status).toBe(409);
    expect(res.body.code).toBe('NOT_ENOUGH_QUESTIONS');
    expect(JSON.stringify(res.body)).not.toMatch(/stack|at .*\(|4 of/);
    expect(events.map((e) => e.kind)).toContain('assessment.not_enough_questions');
  });
});

describe('TC-CUS06-001-C01: the contract of API-ASM-01', () => {
  it('C01 holds counts, pass mark and status only: no question, option text or key', async () => {
    const res = await summaryOf();
    expect(JSON.stringify(res.body)).not.toMatch(/rightOption|questions|options"|text/);
  });

  it('C01 answers for the tenant of the session only: tenant 2 has its own bank and settings', async () => {
    settings.seed('t2', { questionCount: 3 });
    expect((await summaryOf('tenant2-token')).body.data.questionCount).toBe(3);
    expect((await summaryOf('kiosk-token')).body.data.questionCount).toBe(10);
  });

  it('C01 the route is not on the public list', () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', '/api/customer/v1/assessment/summary')).toBe(false);
  });
});

const START = '/api/customer/v1/assessment/attempts';
let keyCounter = 0;
const freshKey = () => `start-key-${String(++keyCounter).padStart(10, '0')}`;
const start = (token: string | null = 'kiosk-token', key: string | null = freshKey(), query = '') => {
  let r = request(app.getHttpServer()).post(START + query);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send({});
};
const doneRow = (id: string, over: Record<string, unknown> = {}) => attemptRow({ id, status: 'not_passed', started_at: '2027-01-02T10:00:00.000Z', submitted_at: '2027-01-02T10:10:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false, ...over });

describe('TC-CUS06-002-P01: a start draws the questions', () => {
  it('P01 answers 201 {data:{attemptId, questions}} with the numbered questions, text, options and the picture address, and stores an attempt in progress', async () => {
    const res = await start();
    expect(res.status).toBe(201);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(res.body.data.questions).toHaveLength(10);
    const first = res.body.data.questions.find((q: { number: number }) => q.number === 1);
    expect(Object.keys(first).sort()).toEqual(['number', 'options', 'pictureAddress', 'questionId', 'text']);
    expect(first.options.map((o: { position: number }) => o.position)).toEqual([1, 2, 3]);
    expect((await attempts.findOwned('t1', 'c1', res.body.data.attemptId))?.status).toBe('in_progress');
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });

  it('P01 a question with a picture carries an address made by the file door, for this customer', async () => {
    const res = await start();
    const withPicture = res.body.data.questions.filter((q: { pictureAddress: string | null }) => q.pictureAddress !== null);
    for (const q of withPicture) expect(q.pictureAddress).toMatch(/^https:\/\/files\.example\.test\/pic-1\?for=c1&ttl=\d+$/);
  });
});

describe('TC-CUS06-002-P02: start again', () => {
  it('P02 closes the old unsubmitted attempt, clears its answers and opens a new one with no answers', async () => {
    const first = await start();
    const firstId = first.body.data.attemptId;
    await answers.upsert('t1', firstId, first.body.data.questions[0].questionId, 2, NOW.toISOString());
    const second = await start();
    expect(second.status).toBe(201);
    expect(second.body.data.attemptId).not.toBe(firstId);
    expect((await attempts.findOwned('t1', 'c1', firstId))?.status).toBe('closed');
    expect(await answers.listForAttempt('t1', firstId)).toEqual([]);
    expect((await answers.listForAttempt('t1', second.body.data.attemptId)).every((a) => a.option_chosen === null)).toBe(true);
  });
});

describe('TC-CUS06-002-P03: the draw', () => {
  it('P03 no question twice, and only questions of the tenant of the session', async () => {
    const res = await start();
    const ids = res.body.data.questions.map((q: { questionId: string }) => q.questionId);
    expect(new Set(ids).size).toBe(10);
    seedBank('t2', 12, { text: 'Tenant two text' });
    expect(JSON.stringify((await start('kiosk-token')).body)).not.toContain('Tenant two text');
  });

  it('007-P02 only the vehicle types the tenant switched on are drawn', async () => {
    stand.questionReader().seed('t1', [...Array.from({ length: 10 }, (_, i) => ({ questionId: `g-${i}`, version: 1, lessonId: 'l-1', vehicleType: 'generic', language: 'en', text: 'G', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const })), ...Array.from({ length: 10 }, (_, i) => ({ questionId: `h-${i}`, version: 1, lessonId: 'l-1', vehicleType: 'heavy', language: 'en', text: 'H', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const }))]);
    settings.seed('t1', { vehicleTypes: ['generic'] });
    const ids = (await start()).body.data.questions.map((q: { questionId: string }) => q.questionId);
    expect(ids.every((id: string) => id.startsWith('g-'))).toBe(true);
  });
});

describe('TC-CUS06-002-P04 and TC-CUS06-007-P04: not enough questions', () => {
  it('P04 a short bank is refused with the standard 409 and no attempt is created', async () => {
    seedBank('t1', 4);
    const res = await start();
    expect([res.status, res.body.code]).toEqual([409, 'NOT_ENOUGH_QUESTIONS']);
    expect(await attempts.latestByCustomer('t1', 'c1')).toBeUndefined();
  });
});

describe('TC-CUS06-002-P05 and TC-CUS06-007-P05, P06: tries', () => {
  it('P05 after a result with tries left a new attempt is drawn', async () => {
    settings.seed('t1', { triesLimit: 3 });
    await attempts.insert('t1', doneRow('a0'));
    expect((await start()).status).toBe(201);
  });

  it('007-P05 a limit of tries reached is refused with the standard 409 TRIES_USED, even on a direct call, and no attempt is created', async () => {
    settings.seed('t1', { triesLimit: 1 });
    await attempts.insert('t1', doneRow('a0'));
    const res = await start();
    expect([res.status, res.body.code]).toEqual([409, 'TRIES_USED']);
    expect((await attempts.latestByCustomer('t1', 'c1'))?.id).toBe('a0');
  });

  it('007-P06 with no limit set any number of tries is allowed', async () => {
    for (let i = 0; i < 4; i += 1) expect((await start()).status).toBe(201);
  });
});

describe('TC-CUS06-007-P01 and P03: the settings and the copy at the start', () => {
  it('007-P01 the number of questions comes from the tenant setting', async () => {
    settings.seed('t1', { questionCount: 5 });
    expect((await start()).body.data.questions).toHaveLength(5);
  });

  it('007-P03 the attempt keeps the pass mark and the question versions of the moment of the start', async () => {
    settings.seed('t1', { passMarkPct: 80 });
    const res = await start();
    settings.seed('t1', { passMarkPct: 50 });
    expect((await attempts.findOwned('t1', 'c1', res.body.data.attemptId))?.pass_mark_pct).toBe(80);
    expect((await answers.listForAttempt('t1', res.body.data.attemptId)).every((a) => a.question_version === 1)).toBe(true);
  });
});

describe('TC-CUS06-002-S01: the same key twice', () => {
  it('S01 gives the same answer and creates one attempt, and the second answer says it is a replay', async () => {
    const key = 'same-start-key-0001';
    const a = await start('kiosk-token', key);
    const b = await start('kiosk-token', key);
    expect(b.body).toEqual(a.body);
    expect(b.headers['idempotent-replay']).toBe('true');
    expect(await attempts.countUsed('t1', 'c1')).toBe(0);
    expect(audit.filter((e) => e.what === 'assessment.attempt.start')).toHaveLength(1);
  });
});

describe('TC-CUS06-002-C02, S02 and S05: the contract of API-ASM-02', () => {
  it('C02 a missing or too long Idempotency-Key is refused 422 naming the field; one shorter than 16 characters is refused 400, all with the standard body', async () => {
    for (const key of [null, 'x'.repeat(65)]) {
      const res = await start('kiosk-token', key);
      expect([res.status, res.body.fields[0].field], String(key)).toEqual([422, 'idempotencyKey']);
    }
    const short = await start('kiosk-token', 'short');
    expect(short.status).toBe(400);
    expect(Object.keys(short.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  });

  it('C02 no session is 401, no right is 403, an unknown language is 422, and the route is not public', async () => {
    expect((await start(null)).status).toBe(401);
    expect((await start('norights-token')).status).toBe(403);
    const res = await start('kiosk-token', freshKey(), '?language=fr');
    expect([res.status, res.body.fields[0].field]).toEqual([422, 'language']);
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', START)).toBe(false);
  });

  it('S03 (TC-CUS06-002-S03) no right option, reason or score is in the answer', async () => {
    expect(JSON.stringify((await start()).body)).not.toMatch(/rightOption|reason|score|lessonId/);
  });

  it('S02 and S05 more calls than the stated number in a minute are refused with the standard 429', async () => {
    expect(ASSESSMENT_START_RATE).toEqual({ name: 'customer-assessment-start', limit: 10, windowSeconds: 60 });
    const codes: number[] = [];
    for (let i = 0; i < 11; i += 1) codes.push((await start()).status);
    expect(codes.slice(0, 10).every((c) => c === 201)).toBe(true);
    expect(codes[10]).toBe(429);
  });
});
