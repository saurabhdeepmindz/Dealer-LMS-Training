/**
 * @file    assessment.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-001
 * @subtask ST-CUS06-001-BE-01
 * @tc      TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01, TC-CUS06-007-P07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route GET /api/customer/v1/assessment/summary over HTTP as the contract API-ASM-01 says: the signed-in customer reads the quiz introduction (the number of questions, the pass mark, the status, the answered and skipped counts of an unsubmitted attempt, the tries left) and never a question or a key. A call without a valid session or without the right is refused with the standard body. The route answers inside the data envelope, is not stored by browsers and is not on the public list.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AssessmentPortStandIns, AssessmentSettingsReader, AttemptSummaryService, InMemoryAssessmentSettingsSource, RetryPolicy } from '@libs/assessment';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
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
import { ASSESSMENT_TAKE_PERMISSION, AssessmentController } from './assessment.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const events: Array<{ kind: string }> = [];
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};
const NOW = new Date('2027-01-10T10:00:00.000Z');

let app: INestApplication;
let attempts: InMemoryQuizAttemptRepository;
let answers: InMemoryQuizAnswerRepository;
let settings: InMemoryAssessmentSettingsSource;
let stand: AssessmentPortStandIns;

const seedBank = (tenant: string, n: number) => stand.questionReader().seed(tenant, Array.from({ length: n }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: `l-${(i % 2) + 1}`, vehicleType: 'generic', language: 'en', text: `Text ${i + 1}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const })));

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
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [AssessmentController],
    providers: [{ provide: AttemptSummaryService, useValue: summary }, { provide: AttemptSummaryTransformer, useValue: new AttemptSummaryTransformer() }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => NOW.getTime() }));
  await a.init();
  return a;
};

beforeEach(async () => { refusals.length = 0; events.length = 0; app = await build(); });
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
