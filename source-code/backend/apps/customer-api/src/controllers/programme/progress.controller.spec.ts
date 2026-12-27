/**
 * @file    progress.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-01
 * @tc      TC-CUS02-004-C02, TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the route GET /api/customer/v1/programme/progress over HTTP as the contract API-PRG-02 says: the signed-in customer gets the own progress, scores and
 * rewards (P01), the same on a second device (P02), the progress saved before an exit and the next step after a new sign-in (P03); a call without a valid session is
 * refused 401 and without the right 403 with a security-log entry (S01); a customer id in the path or query changes nothing; the answer is not stored; the route is not on
 * the public list (C02).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { StandardErrorFilter } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { InMemoryCertificateState, InMemoryProgressRepository, InMemoryResults, InMemoryStageState, ProgressService } from '@libs/learning';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { ProgressTransformer } from '../../transformer/progress.transformer.js';
import { PROGRESS_RATE, PROGRESS_READ_PERMISSION, ProgressController } from './progress.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const STAGES = [{ stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] }, { stageId: 'st2', name: 'Road', lessonIds: ['l3', 'l4'] }];
const step = (id: string, tenant: string, customer: string, lesson: string, state: string, tip = 0) => ({ id, tenant_id: tenant, customer_id: customer, lesson_id: lesson, state, tip_index: tip, saved_at: '2026-12-27T10:00:00.000Z' }) as never;
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'phone-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' },
  'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};

let app: INestApplication;
let repo: InMemoryProgressRepository;
let calls = 0;

const build = async (): Promise<INestApplication> => {
  repo = new InMemoryProgressRepository();
  const stages = new InMemoryStageState();
  const results = new InMemoryResults();
  const certificate = new InMemoryCertificateState();
  for (const t of ['t1', 't2']) stages.seed(t, STAGES);
  await repo.upsertStep('t1', step('p1', 't1', 'c1', 'l1', 'done'));
  await repo.upsertStep('t1', step('p2', 't1', 'c1', 'l2', 'done'));
  await repo.upsertStep('t1', step('p3', 't1', 'c1', 'l3', 'seen', 2));
  await repo.upsertStep('t1', step('p4', 't1', 'c2', 'l1', 'done'));
  await repo.upsertStep('t2', step('q1', 't2', 'c1', 'l1', 'done'));
  results.seed('t1', 'c1', { scores: [{ stageId: 'st1', score: 9, outOf: 10 }], rewards: [{ rewardId: 'r1', name: 'Basics done', earnedAt: '2026-12-27T10:00:00.000Z' }] });
  results.seed('t1', 'c2', { scores: [{ stageId: 'st1', score: 1, outOf: 10 }], rewards: [] });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [PROGRESS_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const service = new ProgressService({ tenant: tenantContext, progress: repo, stages, results, certificate });
  const countingService = { read: async (i: { customerId: string }) => { calls += 1; return service.read(i); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [ProgressController],
    providers: [{ provide: ProgressService, useValue: countingService }, { provide: ProgressTransformer, useValue: new ProgressTransformer() }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await a.init();
  return a;
};

beforeAll(async () => { app = await build(); });
afterAll(async () => app?.close());
beforeEach(() => { refusals.length = 0; calls = 0; });

const PATH = '/api/customer/v1/programme/progress';
const read = (token: string | null = 'kiosk-token', query = '', server: INestApplication = app) => {
  let r = request(server.getHttpServer()).get(PATH + query);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
};

describe('TC-CUS02-004-P01: the customer reads the own progress, scores and rewards', () => {
  it('P01 answers 200 {data} with the counts, stages, next step, scores, rewards and certificate flag; not stored; browser protections', async () => {
    const res = await read();
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ percent: 50, lessonsDone: 2, lessonsTotal: 4, stagesStarted: 2, stagesTotal: 2, next: { stageId: 'st2', lessonId: 'l3', tipIndex: 2 }, certificateEarned: false });
    expect(res.body.data.stages).toEqual([{ stageId: 'st1', state: 'done', percent: 100 }, { stageId: 'st2', state: 'open', percent: 0 }]);
    expect(res.body.data.scores).toEqual([{ stageId: 'st1', score: 9, outOf: 10 }]);
    expect(res.body.data.rewards).toHaveLength(1);
    expect(res.headers['cache-control']).toMatch(/no-store/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(JSON.stringify(res.body)).not.toMatch(/mobile|tenant_id|customer_id/);
  });

  it('P01 a customer id in the query or another tenant\'s token changes nothing: only the own record of the own tenant comes back', async () => {
    const own = (await read('kiosk-token')).body;
    expect((await read('kiosk-token', '?customerId=c2&tenantId=t2')).body).toEqual(own);
    const other = await read('other-token');
    expect(other.body.data.scores).toEqual([{ stageId: 'st1', score: 1, outOf: 10 }]);
    expect(other.body.data.lessonsDone).toBe(1);
    expect((await read('tenant2-token')).body.data).toMatchObject({ lessonsDone: 1, scores: [], rewards: [] });
  });
});

describe('TC-CUS02-004-P02 and TC-CUS02-004-P03: the same progress on any device and after an exit', () => {
  it('P02 a second device (another session of the same customer) reads exactly the same progress', async () => {
    expect((await read('phone-token')).body).toEqual((await read('kiosk-token')).body);
  });

  it('P03 the progress saved before the exit is returned after a new sign-in and the next step is named', async () => {
    await repo.upsertStep('t1', step('p5', 't1', 'c1', 'l3', 'done'));
    const res = await read('phone-token');
    expect(res.body.data.lessonsDone).toBe(3);
    expect(res.body.data.next).toEqual({ stageId: 'st2', lessonId: 'l4', tipIndex: 0 });
  });
});

describe('TC-CUS02-004-S01: a read without a valid session is refused', () => {
  it('S01 no token and a bad token answer 401 and nothing is read', async () => {
    expect((await read(null)).status).toBe(401);
    expect((await read('bad-token')).status).toBe(401);
    expect(calls).toBe(0);
  });

  it('S01 a caller without the right is refused 403 and a security-log entry is written', async () => {
    const res = await read('norights-token');
    expect(res.status).toBe(403);
    expect(calls).toBe(0);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.what).toContain('GET /api/customer/v1/programme/progress refused');
    expect(refusals[0]?.actorId).toBe('c3');
  });
});

describe('TC-CUS02-004-C02: contract API-PRG-02', () => {
  it('C02 the route is GET on the contract path and is not on the public list', () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH)).toBe(false);
  });

  it('C02 other methods are not served and a door that fails gives the standard 500 without detail', async () => {
    expect((await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
    const broken = await build();
    const spy = broken.get(ProgressService) as unknown as { read: () => Promise<never> };
    spy.read = async () => { throw new Error('stage service down: secret detail'); };
    const res = await read('kiosk-token', '', broken);
    await broken.close();
    expect(res.status).toBe(500);
    expect(JSON.stringify(res.body)).not.toContain('secret detail');
  });

  it('C02 past the rate limit the answer is 429', async () => {
    const tight = await build();
    let last = 0;
    for (let i = 0; i < PROGRESS_RATE.limit + 1; i += 1) last = (await read('kiosk-token', '', tight)).status;
    await tight.close();
    expect(last).toBe(429);
  });
});
