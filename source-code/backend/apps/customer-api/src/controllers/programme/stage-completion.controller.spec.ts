/**
 * @file    stage-completion.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-01
 * @tc      TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02, TC-CUS03-006-C06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route GET /api/customer/v1/programme/stages/{stageId}/completion over HTTP as the contract API-PRG-06 says, with the real guards, filter, pipe, completion service (over the real stage rules) and transformer and in-memory stand-ins: a complete stage gives the tips seen, the three stage states and the next step, with no points or badges (P01 to P10); a stage that is not complete is 409 and nothing is written; another customer's progress or another tenant's stage gives nothing (S02); the route is on the contract path, not public, not cacheable and rate limited (C06).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { StandardErrorFilter, StatusTransitionPolicy } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { InMemoryAssessmentResult, InMemoryLessonReader, InMemoryProgrammeSettings, InMemoryProgrammeSource, InMemoryStageStateRepository, InMemoryTipStateRepository, NextStepPicker, StageCompletionService, StageProgressService, StageSummaryBuilder, StageUnlockPolicy } from '@libs/learning';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { StageCompletionResponseDto } from '../../dtos/programme/stage-completion-response.dto.js';
import { StageCompletionTransformer } from '../../transformer/stage-completion.transformer.js';
import { STAGE_COMPLETION_RATE, STAGE_COMPLETION_READ_PERMISSION, StageCompletionController } from './stage-completion.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const AT = '2026-12-28T10:00:00.000Z';
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };
const part = (partId: string, order: number) => ({ partId, name: `Lesson ${partId}`, order });
const stage = (id: string, order: number, name: string, parts: string[]) => ({ stageId: id, name, order, hidden: false, parts: parts.map((p, i) => part(p, i + 1)) });
const TIPS: Record<string, number> = { l1: 3, l2: 2, l3: 2, l4: 1 };
const tip = (customer: string, lessonId: string, tipIndex: number, state: 'seen' | 'skipped') => ({ id: `${customer}-${lessonId}-${tipIndex}`, tenant_id: 't1', customer_id: customer, lesson_id: lessonId, tip_index: tipIndex, state, updated_at: AT }) as never;

let app: INestApplication;
let tips: InMemoryTipStateRepository;
let stageRows: InMemoryStageStateRepository;
let results: InMemoryAssessmentResult;
let audit: unknown[];
let refusals: Array<{ what: string; actorId?: string }>;

const see = async (customer: string, lessons: string[], skip: Record<string, number> = {}) => {
  for (const l of lessons) for (let i = 0; i < (TIPS[l] as number); i += 1) await tips.upsert('t1', tip(customer, l, i, skip[l] === i ? 'skipped' : 'seen'));
};

const build = async (): Promise<INestApplication> => {
  const source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 1, stages: [stage('s1', 1, 'Awareness', ['l1', 'l2']), stage('s2', 2, 'Education', ['l3']), stage('s3', 3, 'Assessment', ['l4'])] });
  source.seed('t2', { version: 1, stages: [stage('x1', 1, 'Other', ['l9'])] });
  const settings = new InMemoryProgrammeSettings();
  for (const t of ['t1', 't2']) settings.seed(t, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const lessons = new InMemoryLessonReader();
  lessons.seed('t1', Object.entries(TIPS).map(([lessonId, tipCount]) => ({ lessonId, stageId: lessonId === 'l4' ? 's3' : lessonId === 'l3' ? 's2' : 's1', tipCount })));
  lessons.seed('t2', [{ lessonId: 'l9', stageId: 'x1', tipCount: 2 }]);
  tips = new InMemoryTipStateRepository();
  stageRows = new InMemoryStageStateRepository();
  results = new InMemoryAssessmentResult();
  const unlock = new StageUnlockPolicy({ source, settings, states: stageRows, runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const transitions = new StatusTransitionPolicy();
  let n = 0;
  const stages = new StageProgressService({ source, settings, lessons, tips, stageStates: stageRows, unlock, transitions, picker: new NextStepPicker(), now: () => Date.parse(AT), newId: () => `a${(n += 1)}` });
  const completion = new StageCompletionService({ stages, settings, unlock, stageStates: stageRows, transitions, transaction: { run: (work) => work(undefined as never) }, audit: { async record(e) { audit.push(e); return undefined; } }, summaries: new StageSummaryBuilder({ results, masker: new LogMasker() }), now: () => Date.parse(AT), newId: () => `b${(n += 1)}` });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [STAGE_COMPLETION_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({ controllers: [StageCompletionController], providers: [{ provide: StageCompletionService, useValue: completion }, { provide: StageCompletionTransformer, useValue: new StageCompletionTransformer() }] }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await a.init();
  return a;
};

beforeEach(async () => { refusals = []; audit = []; app = await build(); });
afterEach(async () => app?.close());

const PATH = (id: string) => `/api/customer/v1/programme/stages/${id}/completion`;
const get = (stageId: string, token: string | null = 'kiosk-token', query = '') => {
  const r = request(app.getHttpServer()).get(PATH(stageId) + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};

describe('TC-CUS03-006-P01 to P06: the summary of a finished stage', () => {
  it('P01 a stage with every tip seen answers 200 {data} as the contract says, with the stage and its number', async () => {
    await see('c1', ['l1', 'l2']);
    const res = await get('s1');
    expect(res.status).toBe(200);
    expect(StageCompletionResponseDto.matches(res.body.data)).toBe(true);
    expect([res.body.data.stageId, res.body.data.order]).toEqual(['s1', 1]);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('P02 the summary counts the tips seen out of the tips (all 5 of 5) and a skipped tip is not seen (409)', async () => {
    await see('c1', ['l1', 'l2']);
    expect((await get('s1')).body.data).toMatchObject({ tipsSeen: 5, tipsTotal: 5 });
    await tips.upsert('t1', tip('c1', 'l2', 1, 'skipped'));
    expect((await get('s1')).status).toBe(409);
  });

  it('P03 each of the three stages shows done, open now or locked', async () => {
    await see('c1', ['l1', 'l2']);
    expect((await get('s1')).body.data.stages).toEqual([{ stageId: 's1', name: 'Awareness', state: 'done' }, { stageId: 's2', name: 'Education', state: 'open' }, { stageId: 's3', name: 'Assessment', state: 'locked' }]);
  });

  it('P04 with the unlock order kept the next stage is open and the primary button names it', async () => {
    await see('c1', ['l1', 'l2']);
    expect((await get('s1')).body.data.next).toEqual({ kind: 'stage', stageId: 's2', label: 'Start: Education' });
  });

  it('P05 the completion is kept per customer for the reports: it is read from the stage rows of the customer', async () => {
    await see('c1', ['l1', 'l2']);
    expect((await get('s1')).status).toBe(200);
    expect((await get('s1', 'other-token')).status).toBe(409);
  });

  it('P06 no points or badges are in the answer', async () => {
    await see('c1', ['l1', 'l2']);
    expect(JSON.stringify((await get('s1')).body)).not.toMatch(/point|badge|reward|tier/i);
  });
});

describe('TC-CUS03-006-P07 to P10: after Education and after the Assessment', () => {
  it('P07 after Education, Awareness and Education are done, Assessment is open and the next step leads to the quiz', async () => {
    await see('c1', ['l1', 'l2', 'l3']);
    const out = (await get('s2')).body.data;
    expect(out.stages.map((s: { state: string }) => s.state)).toEqual(['done', 'done', 'open']);
    expect(out.next).toEqual({ kind: 'assessment', stageId: 's3', label: 'Start the quiz' });
  });

  it('P08 after the Assessment the next step is the quiz result (score, pass mark) and the three stages are done', async () => {
    await see('c1', ['l1', 'l2', 'l3', 'l4']);
    results.seed('t1', 'c1', { score: 9, passMark: 7, passed: true, attempts: 1 });
    const out = (await get('s3')).body.data;
    expect(out.result).toEqual({ score: 9, passMark: 7, passed: true });
    expect([out.next.kind, out.stages.map((s: { state: string }) => s.state)]).toEqual(['result', ['done', 'done', 'done']]);
  });

  it('P09 a quiz that is not passed leaves the Assessment stage open and the retake open', async () => {
    await see('c1', ['l1', 'l2', 'l3', 'l4']);
    results.seed('t1', 'c1', { score: 3, passMark: 7, passed: false, attempts: 2 });
    const out = (await get('s3')).body.data;
    expect([out.stages[2].state, out.retake]).toEqual(['open', true]);
    expect(JSON.stringify(out)).not.toContain('attempts');
  });

  it('P10 each customer sees only the own completion', async () => {
    await see('c1', ['l1', 'l2']);
    await see('c2', ['l1']);
    expect((await get('s1', 'kiosk-token')).status).toBe(200);
    expect((await get('s1', 'other-token')).status).toBe(409);
  });
});

describe('TC-CUS03-006-S02 and the refusals of the route', () => {
  it('S01 a stage that is not complete gives 409 and writes nothing: no stage row, no audit entry', async () => {
    await see('c1', ['l1']);
    const res = await get('s1');
    expect([res.status, res.body.code]).toEqual([409, 'STAGE_NOT_COMPLETE']);
    expect([stageRows.rows.length, audit.length]).toEqual([0, 0]);
  });

  it('S02 another tenant\'s stage and an unknown stage give 404 and nothing of the stage', async () => {
    await see('c1', ['l1', 'l2']);
    for (const id of ['x1', 'zz9']) {
      const res = await get(id);
      expect(res.status, id).toBe(404);
      expect(JSON.stringify(res.body)).not.toMatch(/Other|tipsSeen/);
    }
    expect((await get('s1', 'tenant2-token')).status).toBe(404);
  });

  it('S02 there is no customer or tenant field to send: any query field or a bad stage id is refused 422', async () => {
    for (const q of ['?customerId=c2', '?tenantId=t2', '?x=1']) {
      const res = await get('s1', 'kiosk-token', q);
      expect(res.status, q).toBe(422);
      expect(res.body.code).toBe('VALIDATION_FAILED');
    }
    expect((await get('s!1')).status).toBe(422);
  });

  it('no session is 401 and a caller without the right is 403 with a security-log entry', async () => {
    expect((await get('s1', null)).status).toBe(401);
    expect((await get('s1', 'bad-token')).status).toBe(401);
    expect((await get('s1', 'norights-token')).status).toBe(403);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.actorId).toBe('c3');
  });
});

describe('TC-CUS03-006-C06: contract API-PRG-06', () => {
  it('C06 the route is GET on the contract path, not public, other methods are not served, and the answer is not cacheable', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH('s1'))).toBe(false);
    expect((await request(app.getHttpServer()).post(PATH('s1')).set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
    expect((await request(app.getHttpServer()).delete(PATH('s1')).set('Authorization', 'Bearer kiosk-token')).status).toBe(404);
    await see('c1', ['l1', 'l2']);
    expect(String((await get('s1')).headers['cache-control'])).toMatch(/no-store/);
  });

  it('C06 the answer holds no tenant, customer or personal field', async () => {
    await see('c1', ['l1', 'l2']);
    expect(JSON.stringify((await get('s1')).body)).not.toMatch(/"t1"|"c1"|tenantId|customerId|firstName|assistant/);
  });

  it('C06 a failing store fails closed: the standard refusal body (403) without detail and without a summary', async () => {
    tips.listByStage = async () => { throw new Error('select * from tip_state at pg.Client.query (node_modules/pg/lib/client.js:12)'); };
    await see('c1', ['l1', 'l2']);
    const res = await get('s1');
    expect(res.status).toBe(403);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(res.body)).not.toMatch(/select|pg\.|node_modules|stack/);
  });

  it('C06 past the rate limit the answer is 429', async () => {
    let last = 0;
    for (let i = 0; i < STAGE_COMPLETION_RATE.limit + 1; i += 1) last = (await get('s1')).status;
    expect(last).toBe(429);
  });
});
