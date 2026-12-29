/**
 * @file    answer-key-leak.spec.ts
 * @module  Assessment
 * @story   US-CUS06-006
 * @subtask ST-CUS06-006-BE-04
 * @tc      TC-CUS06-006-S06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: walks every route of the quiz (introduction, start, submit, result) and several failures end to end, with a question bank that carelessly puts the right option and a marker on every row it gives, and asserts that no response body, header, log line, security event, audit record or refusal record holds the right option, the key names or the marker.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AssessmentPortStandIns, AssessmentSettingsReader, AttemptSummaryService, AttemptTransitions, InMemoryAssessmentSettingsSource, InMemoryPictureAddress, InMemoryQuestionReader, LessonRevisitBuilder, PassMarkPolicy, PublishedQuestionAdapter, QuestionPicker, QuizDrawService, ResultService, RetryPolicy, ScoringService, SubmitAttemptService } from '@libs/assessment';
import type { PublishedQuestionSource } from '@libs/assessment';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter, StatusTransitionPolicy } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { AssessmentConfig } from '../../../config/assessment.js';
import { PublicRoutes } from '../../../config/public-routes.js';
import { ASSESSMENT_PICTURE_ADDRESS, ASSESSMENT_TAKE_PERMISSION, AssessmentController } from '../../../apps/customer-api/src/controllers/assessment/assessment.controller.js';
import { AttemptSummaryTransformer } from '../../../apps/customer-api/src/transformer/assessment/attempt-summary.transformer.js';
import { AttemptTransformer } from '../../../apps/customer-api/src/transformer/assessment/attempt.transformer.js';
import { ResultTransformer } from '../../../apps/customer-api/src/transformer/assessment/result.transformer.js';
import { InMemoryQuizAnswerRepository } from '../../../libs/assessment/src/repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../../../libs/assessment/src/repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository } from '../../../libs/assessment/src/repositories/quiz-attempt-lesson/index.js';

/** Every spelling of the key that must never leave, and the marker the careless bank puts on each row. */
const LEAK = /KEYMARK|rightOption|right_option|correctOption|correct_option|answerKey|answer_key/i;
const NOW = new Date('2027-01-10T10:00:00.000Z');

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const seen: string[] = [];
const record = (...parts: unknown[]) => { seen.push(JSON.stringify(parts, (_k, v) => (v instanceof Error ? { name: v.name, message: v.message } : v))); };
let app: INestApplication;
let stand: AssessmentPortStandIns;
let settings: InMemoryAssessmentSettingsSource;
let n = 0;
const uuid = () => `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`;

/** A bank that puts the key on every row it gives, as a careless one would. */
const carelessSource = (reader: InMemoryQuestionReader): PublishedQuestionSource => {
  const dirty = <T extends object>(rows: readonly T[]) => rows.map((r) => ({ ...r, rightOption: 2, correctOption: 2, answerKey: 'KEYMARK', right_option: 2 }));
  return {
    count: (t, v) => reader.count(t, v),
    drawable: async (t, v, l) => dirty(await reader.drawable(t, v, l)),
    byVersions: async (t, r, l) => dirty(await reader.byVersions(t, r, l)),
    keysFor: (t, r) => reader.keysFor(t, r),
  };
};

const build = async (): Promise<INestApplication> => {
  n = 0;
  seen.length = 0;
  stand = new AssessmentPortStandIns();
  settings = new InMemoryAssessmentSettingsSource();
  stand.questionReader().seed('t1', Array.from({ length: 12 }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: `l-${(i % 2) + 1}`, vehicleType: 'generic', language: 'en', text: `Question ${i + 1}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: i === 0 ? 'pic-1' : null, rightOption: 1 as const })));
  stand.stageCompletion().seed('t1', 'c1', []);
  stand.certificateIssuer().seed('t1', 'c1', { certificateId: 'cert-1', serial: 'CERT-1' });
  stand.lessonTitles().seed('t1', 'en', [{ lessonId: 'l-1', title: 'Brakes' }, { lessonId: 'l-2', title: 'Tyres' }]);
  const attempts = new InMemoryQuizAttemptRepository();
  const answers = new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
  const lessons = new InMemoryQuizAttemptLessonRepository();
  const adapter = new PublishedQuestionAdapter(carelessSource(stand.questionReader()));
  const defaults = new AssessmentConfig({}).defaults();
  const settingsReader = new AssessmentSettingsReader(settings, defaults);
  const auditor = { record: async (e: unknown) => { record('audit', e); } };
  const transitions = new AttemptTransitions(new StatusTransitionPolicy());
  const summary = new AttemptSummaryService({ settings: settingsReader, questions: adapter, attempts, answers, retry: new RetryPolicy(), events: { emit: (kind, detail) => record('event', kind, detail) }, now: () => NOW });
  const draw = new QuizDrawService({ dealers: { dealerOf: async () => undefined }, settings: settingsReader, retry: new RetryPolicy(), questions: adapter, picker: new QuestionPicker({ bytes: (len) => Buffer.from(Array.from({ length: len }, (_, i) => (i * 31 + n * 5 + 1) % 256)) }), attempts, answers, transaction: { run: (w) => w() }, transitions, audit: auditor, newId: uuid, now: () => NOW });
  const submit = new SubmitAttemptService({ attempts, answers, lessons, scoring: new ScoringService(adapter), passMark: new PassMarkPolicy(), revisit: new LessonRevisitBuilder(adapter), stages: stand.stageCompletion(), certificates: stand.certificateIssuer(), transaction: { run: (w) => w() }, transitions, audit: auditor, newId: uuid, now: () => NOW });
  const result = new ResultService({ attempts, lessons, titles: stand.lessonTitles(), certificates: stand.certificateIssuer() });
  const rights = new InMemoryRolePermissionReader();
  rights.seed('t1', 'c1', [ASSESSMENT_TAKE_PERMISSION]);
  const tenantContext = new TenantContext();
  const verify = async (token: string) => { if (token !== 'kiosk-token') throw new SessionExpiredException(); return { userId: 'c1', tenantId: 't1', unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { record('refusal', e); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const logger = { error: (...a: unknown[]) => record('log', a), warn: (...a: unknown[]) => record('log', a), info: (...a: unknown[]) => record('log', a) } as never;
  const moduleRef = await Test.createTestingModule({
    controllers: [AssessmentController],
    providers: [
      { provide: AttemptSummaryService, useValue: summary }, { provide: QuizDrawService, useValue: draw }, { provide: SubmitAttemptService, useValue: submit }, { provide: ResultService, useValue: result },
      { provide: AttemptSummaryTransformer, useValue: new AttemptSummaryTransformer() }, { provide: AttemptTransformer, useValue: new AttemptTransformer() }, { provide: ResultTransformer, useValue: new ResultTransformer() },
      { provide: ASSESSMENT_PICTURE_ADDRESS, useValue: new InMemoryPictureAddress() },
    ],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(logger));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => NOW.getTime() }));
  await a.init();
  return a;
};

beforeEach(async () => { app = await build(); });
afterEach(async () => app?.close());

let keyN = 0;
const call = async (method: 'get' | 'post', path: string, body?: unknown) => {
  let r = request(app.getHttpServer())[method](`/api/customer/v1/assessment/${path}`).set('Authorization', 'Bearer kiosk-token');
  if (method === 'post') r = r.set('Idempotency-Key', `leak-test-key-${String(++keyN).padStart(8, '0')}`);
  const res = await (method === 'post' ? r.send((body ?? {}) as object) : r);
  record('response', res.status, res.headers, res.body);
  return res;
};
const nothingLeaked = (): void => {
  const leaked = seen.filter((line) => LEAK.test(line));
  expect(leaked, leaked.join('\n').slice(0, 300)).toEqual([]);
};

describe('TC-CUS06-006-S06: the answer key never leaves, on any route, log or error', () => {
  it('the introduction, the start, the submit and the result hold no key, even when the bank puts one on every row', async () => {
    expect((await call('get', 'summary')).status).toBe(200);
    const started = await call('post', 'attempts');
    expect(started.status).toBe(201);
    const ids = started.body.data.questions.map((q: { questionId: string }) => q.questionId) as string[];
    expect((await call('post', `attempts/${started.body.data.attemptId}/submit`, { answers: ids.map((questionId, i) => (i < 8 ? { questionId, option: 1 } : { questionId, option: 3 })) })).status).toBe(200);
    expect((await call('get', `attempts/${started.body.data.attemptId}/result`)).status).toBe(200);
    expect((await call('get', 'summary')).status).toBe(200);
    expect(seen.length).toBeGreaterThanOrEqual(7);
    nothingLeaked();
  });

  it('refusals and a forced failure hold no key: a missing key, a bad body, another attempt, a short bank, a failing bank', async () => {
    const started = await call('post', 'attempts');
    const id = started.body.data.attemptId as string;
    await call('post', `attempts/${id}/submit`, { answers: [{ questionId: 'q-99', option: 1 }] });
    await call('post', `attempts/${id}/submit`, { answers: [{ questionId: 'q-1', option: 9 }], score: 100 });
    await call('get', 'attempts/00000000-0000-4000-8000-0000000000ff/result');
    await call('get', `attempts/${id}/result`);
    stand.questionReader().failNext(new Error('bank down'));
    expect((await call('get', 'summary')).status).toBe(500);
    stand.questionReader().seed('t1', []);
    expect((await call('post', 'attempts')).status).toBe(409);
    expect((await call('get', 'summary')).status).toBe(409);
    nothingLeaked();
  });

  it('the checker itself catches a leak: a marker put into a body is found', () => {
    record('response', 200, {}, { data: { answerKey: 'KEYMARK' } });
    expect(seen.filter((line) => LEAK.test(line))).toHaveLength(1);
  });
});
