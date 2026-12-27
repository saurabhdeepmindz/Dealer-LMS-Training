/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-completion.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-IN-01
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind test
 */
/**
 * Class RTM: ST-CUS03-006-IN-01 | US-CUS03-006 | API-PRG-06 | supporting test
 * @class StageCompletionApiSpec
 * In plain words: the stage completion story over HTTP on API-PRG-06 with the real guards, pipe, completion service (over the real stage rules) and transformer: the happy case (status, body shape, headers), each refusal (no token 401, no right 403, stage not complete 409, another tenant 404, bad input 422) with the standard error body, and the check that no mobile number, name or internal id appears in any answer.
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
import { PublicRoutes } from '../../config/public-routes.js';
import { STAGE_COMPLETION_READ_PERMISSION, StageCompletionController } from '../../apps/customer-api/src/controllers/programme/stage-completion.controller.js';
import { StageCompletionResponseDto } from '../../apps/customer-api/src/dtos/programme/stage-completion-response.dto.js';
import { StageCompletionTransformer } from '../../apps/customer-api/src/transformer/stage-completion.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const AT = '2026-12-28T10:00:00.000Z';
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };
const part = (partId: string) => ({ partId, name: `Lesson ${partId}`, order: 1 });
const stage = (id: string, order: number, name: string, parts: string[]) => ({ stageId: id, name, order, hidden: false, parts: parts.map(part) });
const STANDARD = ['code', 'fields', 'message', 'requestId'];

let app: INestApplication;
let tips: InMemoryTipStateRepository;
let stageRows: InMemoryStageStateRepository;
let audit: unknown[];
let refusals: Array<{ what: string; actorId?: string }>;

const seeTips = async (lessonId: string, n: number) => { for (let i = 0; i < n; i += 1) await tips.upsert('t1', { id: `c1-${lessonId}-${i}`, tenant_id: 't1', customer_id: 'c1', lesson_id: lessonId, tip_index: i, state: 'seen', updated_at: AT } as never); };

beforeEach(async () => {
  refusals = []; audit = [];
  const source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 1, stages: [stage('s1', 1, 'Awareness', ['l1']), stage('s2', 2, 'Education', ['l3']), stage('s3', 3, 'Assessment', ['l4'])] });
  source.seed('t2', { version: 1, stages: [stage('x1', 1, 'Other', ['l9'])] });
  const settings = new InMemoryProgrammeSettings();
  for (const t of ['t1', 't2']) settings.seed(t, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const lessons = new InMemoryLessonReader();
  lessons.seed('t1', [{ lessonId: 'l1', stageId: 's1', tipCount: 3 }, { lessonId: 'l3', stageId: 's2', tipCount: 2 }, { lessonId: 'l4', stageId: 's3', tipCount: 1 }]);
  lessons.seed('t2', [{ lessonId: 'l9', stageId: 'x1', tipCount: 2 }]);
  tips = new InMemoryTipStateRepository();
  stageRows = new InMemoryStageStateRepository();
  const unlock = new StageUnlockPolicy({ source, settings, states: stageRows, runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const transitions = new StatusTransitionPolicy();
  let n = 0;
  const stages = new StageProgressService({ source, settings, lessons, tips, stageStates: stageRows, unlock, transitions, picker: new NextStepPicker(), now: () => Date.parse(AT), newId: () => `a${(n += 1)}` });
  const completion = new StageCompletionService({ stages, settings, unlock, stageStates: stageRows, transitions, transaction: { run: (work) => work(undefined as never) }, audit: { async record(e) { audit.push(e); return undefined; } }, summaries: new StageSummaryBuilder({ results: new InMemoryAssessmentResult(), masker: new LogMasker() }), now: () => Date.parse(AT), newId: () => `b${(n += 1)}` });
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [STAGE_COMPLETION_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const guard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({ controllers: [StageCompletionController], providers: [{ provide: StageCompletionService, useValue: completion }, { provide: StageCompletionTransformer, useValue: new StageCompletionTransformer() }] }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), guard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(new TenantContext()));
  await app.init();
});
afterEach(async () => app?.close());

const get = (id: string, token: string | null = 'kiosk-token', query = '') => {
  const r = request(app.getHttpServer()).get(`/api/customer/v1/programme/stages/${id}/completion` + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};

describe('the happy case of API-PRG-06', () => {
  it('answers 200 {data} as the contract says with the headers of a signed-in answer', async () => {
    await seeTips('l1', 3);
    const res = await get('s1');
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(StageCompletionResponseDto.matches(res.body.data)).toBe(true);
    expect(res.body.data).toMatchObject({ stageId: 's1', tipsSeen: 3, tipsTotal: 3, next: { kind: 'stage', stageId: 's2' } });
    expect([res.headers['x-content-type-options'], String(res.headers['cache-control'])]).toEqual(['nosniff', expect.stringMatching(/no-store/)]);
  });
});

describe('each refusal gives the standard error body', () => {
  it('no token 401, a bad token 401, no right 403 with a security-log entry', async () => {
    for (const [token, status] of [[null, 401], ['bad-token', 401], ['norights-token', 403]] as const) {
      const res = await get('s1', token);
      expect(res.status).toBe(status);
      expect(Object.keys(res.body).sort()).toEqual(STANDARD);
    }
    expect(refusals.map((r) => r.actorId)).toEqual(['c3']);
  });

  it('a stage that is not complete is 409 and nothing is written: no stage row, no audit entry, no next stage opened', async () => {
    await seeTips('l1', 2);
    const res = await get('s1');
    expect([res.status, Object.keys(res.body).sort()]).toEqual([409, STANDARD]);
    expect([stageRows.rows.length, audit.length]).toEqual([0, 0]);
  });

  it('a stage of another tenant and an unknown stage are 404 and the other tenant gets nothing of this tenant', async () => {
    await seeTips('l1', 3);
    for (const id of ['x1', 'zz9']) {
      const res = await get(id);
      expect([res.status, Object.keys(res.body).sort()]).toEqual([404, STANDARD]);
    }
    expect((await get('s1', 'tenant2-token')).status).toBe(404);
  });

  it('a field that is not allowed and a bad stage id are 422 naming the field', async () => {
    for (const q of ['?customerId=c2', '?tenantId=t2']) {
      const res = await get('s1', 'kiosk-token', q);
      expect([res.status, Object.keys(res.body).sort()]).toEqual([422, STANDARD]);
      expect(res.body.fields.length).toBeGreaterThan(0);
    }
    expect((await get('s!1')).status).toBe(422);
  });
});

describe('no personal field or internal id appears in any answer', () => {
  it('the answer, every error body and every header hold no mobile number, name, customer or tenant id', async () => {
    await seeTips('l1', 3);
    const all = [await get('s1'), await get('s2'), await get('x1'), await get('s1', null), await get('s1', 'norights-token'), await get('s1', 'kiosk-token', '?x=1')];
    for (const res of all) {
      expect(JSON.stringify(res.body) + JSON.stringify({ ...res.headers, etag: '', date: '' })).not.toMatch(/mobile|"c1"|"c3"|"t1"|"t2"|tenant_id|customer_id|tenantId|customerId|firstName|\b9\d{9}\b/);
    }
  });
});
