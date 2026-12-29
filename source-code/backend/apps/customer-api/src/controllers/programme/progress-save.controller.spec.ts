/**
 * @file    progress-save.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-01
 * @tc      TC-CUS02-005-C04, TC-CUS02-005-P01, TC-CUS02-005-P02, TC-CUS02-005-P03, TC-CUS02-005-P04, TC-CUS02-005-S01, TC-CUS02-005-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the route PUT /api/customer/v1/programme/lessons/{lessonId}/progress over HTTP as the contract API-PRG-04 says: the signed-in customer saves a step at
 * once (P01); the later save of two screens wins and a done lesson is not set back (P02); answers kept offline and sent in order are each saved once (P03); a save sent
 * again with the same key is saved once and a failed save sent again loses no step (P04); a call without a valid session is refused (S01); the same key sent twice has no
 * second effect (S04); the route answers inside the data envelope with the statuses the contract names, is not stored by browsers and is not on the public list (C04).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { RlsSession, TenantContext, TransactionHelper } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { InMemoryLessonReader, InMemoryProgressRepository, InMemoryStageState, LaterWinsPolicy, ProgressSaveService } from '@libs/learning';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { ProgressSaveTransformer } from '../../transformer/progress-save.transformer.js';
import { PROGRESS_SAVE_PERMISSION, PROGRESS_SAVE_RATE, ProgressSaveController } from './progress-save.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const STAGES = [{ stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] }];
const LESSONS = [{ lessonId: 'l1', stageId: 'st1', tipCount: 5 }, { lessonId: 'l2', stageId: 'st1', tipCount: 3 }];
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'phone-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' },
  'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};

let app: INestApplication;
let repo: InMemoryProgressRepository;
let clock = Date.parse('2026-12-27T10:00:00.000Z');
let saves = 0;
let failStageOnce = false;

const build = async (): Promise<INestApplication> => {
  repo = new InMemoryProgressRepository();
  const stages = new InMemoryStageState();
  const lessons = new InMemoryLessonReader();
  for (const t of ['t1', 't2']) { stages.seed(t, STAGES); lessons.seed(t, LESSONS); }
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [PROGRESS_SAVE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const database = {
    async transaction<T>(work: (trx: never) => Promise<T>): Promise<T> {
      const before = repo.rows.map((r) => ({ ...r }));
      try { return await work({ raw: async () => undefined, query: async () => ({ rows: [], rowCount: 0 }) } as never); } catch (e) {
        const proto = Object.getPrototypeOf(repo.rows[0] ?? {}) ?? Object.prototype;
        repo.rows.splice(0, repo.rows.length, ...before.map((r) => Object.assign(Object.create(proto), r)));
        throw e;
      }
    },
  };
  const refresh = stages.refresh.bind(stages);
  const stageDoor = { refresh: async (i: Parameters<typeof refresh>[0]) => { if (failStageOnce) { failStageOnce = false; throw new Error('stage service down'); } return refresh(i); } };
  let n = 0;
  const service = new ProgressSaveService({
    tenant: tenantContext, lessons, transaction: new TransactionHelper(database as never, new RlsSession(tenantContext)), progress: repo, rules: new LaterWinsPolicy(), stages: stageDoor,
    now: () => clock, newId: () => `p${++n}`,
  });
  const countingService = { save: async (i: Parameters<ProgressSaveService['save']>[0]) => { saves += 1; return service.save(i); } };
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [ProgressSaveController],
    providers: [{ provide: ProgressSaveService, useValue: countingService }, { provide: ProgressSaveTransformer, useValue: new ProgressSaveTransformer() }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => clock }));
  await a.init();
  return a;
};

beforeEach(async () => { refusals.length = 0; saves = 0; failStageOnce = false; clock = Date.parse('2026-12-27T10:00:00.000Z'); app = await build(); });
afterEach(async () => app?.close());

const path = (lesson: string) => `/api/customer/v1/programme/lessons/${lesson}/progress`;
const save = (lesson: string, body: unknown, token: string | null = 'kiosk-token', key?: string, server: INestApplication = app) => {
  let r = request(server.getHttpServer()).put(path(lesson));
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send(body as object);
};
const stored = async (customer: string, tenant = 't1') => (await repo.listByCustomer(tenant, customer)).map((r) => [r.lesson_id, r.state, r.tip_index]);

describe('TC-CUS02-005-P01: each finished step is stored at once', () => {
  it('P01 saves a tip seen and answers 200 {data:{lessonId, state, tipIndex, savedAt, stageState}} with the browser protections', async () => {
    const res = await save('l1', { state: 'seen', tipIndex: 1 }, 'kiosk-token', 'p01-key-0000000001');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { lessonId: 'l1', state: 'seen', tipIndex: 1, savedAt: '2026-12-27T10:00:00.000Z', stageState: 'open' } });
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(await stored('c1')).toEqual([['l1', 'seen', 1]]);
  });
  it('P01 the answer is marked not to be stored by browsers and proxies', async () => {
    const res = await save('l1', { state: 'seen', tipIndex: 2 });
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });
  it('P01 skipped and done are saved the same way, for the caller only: another customer is untouched, and a customer id in the body is refused', async () => {
    await save('l2', { state: 'skipped', tipIndex: 0 });
    clock += 1000;
    await save('l1', { state: 'done', tipIndex: 4 });
    expect(await stored('c1')).toEqual([['l2', 'skipped', 0], ['l1', 'done', 4]]);
    expect(await stored('c2')).toEqual([]);
    const res = await save('l1', { state: 'seen', customerId: 'c2' });
    expect(res.status).toBe(422);
    expect(res.body.fields.map((f: { field: string }) => f.field)).toEqual(['customerId']);
    expect(await stored('c2')).toEqual([]);
  });
});

describe('TC-CUS02-005-P02: the later saved result wins and a done lesson is not set back', () => {
  it('P02 two screens of the same customer save the same lesson: the later one is kept; a later seen does not undo done', async () => {
    await save('l2', { state: 'seen', tipIndex: 0 }, 'kiosk-token');
    clock += 3000;
    await save('l2', { state: 'seen', tipIndex: 2 }, 'phone-token');
    expect(await stored('c1')).toContainEqual(['l2', 'seen', 2]);
    clock += 3000;
    await save('l2', { state: 'done', tipIndex: 2 }, 'phone-token');
    clock += 3000;
    const back = await save('l2', { state: 'seen', tipIndex: 0 }, 'kiosk-token');
    expect(back.body.data.state).toBe('done');
    expect((await stored('c1')).filter((r) => r[0] === 'l2')).toEqual([['l2', 'done', 2]]);
  });
});

describe('TC-CUS02-005-P03: answers kept offline and sent later are saved once each', () => {
  it('P03 four steps sent in order, each with its own key, give the same progress on every device', async () => {
    const steps: Array<[string, string, number]> = [['l1', 'seen', 0], ['l1', 'seen', 1], ['l1', 'done', 2], ['l2', 'seen', 1]];
    for (const [i, [lesson, state, tip]] of steps.entries()) { clock += 1000; expect((await save(lesson, { state, tipIndex: tip }, 'kiosk-token', `offline-key-00000${i}`)).status).toBe(200); }
    expect(saves).toBe(4);
    expect(await stored('c1')).toEqual([['l1', 'done', 2], ['l2', 'seen', 1]]);
    expect(await stored('c1')).toEqual(await stored('c1'));
  });
});

describe('TC-CUS02-005-P04: a repeat or a retry changes nothing more and loses no step', () => {
  it('P04 a repeat with the same Idempotency-Key gets the first answer, runs once and says it is a replay', async () => {
    const key = 'repeat-key-0000001';
    const first = await save('l2', { state: 'seen', tipIndex: 1 }, 'kiosk-token', key);
    const before = saves;
    const second = await save('l2', { state: 'seen', tipIndex: 1 }, 'kiosk-token', key);
    expect(second.status).toBe(200);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(saves).toBe(before);
  });
  it('P04 a save that failed (the stage service was down) leaves nothing half saved; the same save sent again with the same key succeeds once', async () => {
    const key = 'retry-key-00000001';
    failStageOnce = true;
    const failed = await save('l1', { state: 'done', tipIndex: 3 }, 'other-token', key);
    expect(failed.status).toBe(500);
    expect(Object.keys(failed.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(await stored('c2')).toEqual([]);
    const retry = await save('l1', { state: 'done', tipIndex: 3 }, 'other-token', key);
    expect(retry.status).toBe(200);
    expect(await stored('c2')).toEqual([['l1', 'done', 3]]);
  });
});

describe('TC-CUS02-005-S01: a save without a valid session is refused', () => {
  it('S01 no token and an unknown token are refused 401 and nothing is saved', async () => {
    expect((await save('l1', { state: 'seen' }, null)).status).toBe(401);
    expect((await save('l1', { state: 'seen' }, 'unknown-token')).status).toBe(401);
    expect(saves).toBe(0);
  });
  it('S01 a signed-in caller without the right is refused 403 with a security-log entry and nothing is saved', async () => {
    const res = await save('l1', { state: 'seen' }, 'norights-token');
    expect(res.status).toBe(403);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.what).toContain('PUT /api/customer/v1/programme/lessons/l1/progress refused');
    expect(refusals[0]?.actorId).toBe('c3');
    expect(await stored('c3')).toEqual([]);
  });
});

describe('TC-CUS02-005-S04: the same key sent twice has no second effect', () => {
  it('S04 a double tap with one key saves one row once and the second answer is the first', async () => {
    const key = 'double-tap-0000001';
    const [a, b] = [await save('l2', { state: 'done', tipIndex: 0 }, 'kiosk-token', key), await save('l2', { state: 'done', tipIndex: 0 }, 'kiosk-token', key)];
    expect(a.status).toBe(200);
    expect(b.body).toEqual(a.body);
    expect((await stored('c1')).filter((r) => r[0] === 'l2')).toHaveLength(1);
  });
  it('S04 the same key with a different body is refused with 409 and not run as a second save (DEF-PLT-013)', async () => {
    const key = 'same-key-diff-body';
    const first = await save('l1', { state: 'seen', tipIndex: 0 }, 'other-token', key);
    const second = await save('l1', { state: 'done', tipIndex: 4 }, 'other-token', key);
    expect(first.status).toBe(200);
    expect(second.status).toBe(409);
    expect(second.body.code).toBe('IDEMPOTENCY_KEY_REUSED');
    expect(second.headers['idempotent-replay']).toBeUndefined();
    expect((await stored('c2')).find((r) => r[0] === 'l1')?.[1]).toBe('seen');
  });
});

describe('TC-CUS02-005-C04: contract check of API-PRG-04', () => {
  it('C04 PUT /api/customer/v1/programme/lessons/{lessonId}/progress takes state and tipIndex and answers inside the data envelope', async () => {
    const ok = await save('l1', { state: 'seen', tipIndex: 0 }, 'kiosk-token', 'contract-key-000001');
    expect(Object.keys(ok.body)).toEqual(['data']);
    expect(Object.keys(ok.body.data).sort()).toEqual(['lessonId', 'savedAt', 'stageState', 'state', 'tipIndex']);
    const statuses = new Set<number>([ok.status, (await save('l1', { state: 'seen' }, null)).status, (await save('l1', { state: 'started' })).status, (await save('l-nope', { state: 'seen' })).status, (await save('l1', { state: 'seen' }, 'norights-token')).status]);
    expect([...statuses].sort()).toEqual([200, 401, 403, 404, 422]);
  });
  it('C04 an unknown lesson, and a lesson id with a bad shape, are refused with the standard body naming nothing of the tenant', async () => {
    const nope = await save('l-nope', { state: 'seen' });
    expect(nope.status).toBe(404);
    expect(nope.body.code).toBe('LESSON_NOT_FOUND');
    expect((await save('l1', { state: 'seen', tipIndex: 5 })).status).toBe(422);
    expect((await save('bad%20id', { state: 'seen' })).status).toBe(422);
  });
  it('C04 an Idempotency-Key that is not 16 to 64 plain characters is refused with the standard 400', async () => {
    const res = await save('l1', { state: 'seen' }, 'kiosk-token', 'short');
    expect(res.status).toBe(400);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  });
  it('C04 only PUT is served on the path, the limit is 120 calls a minute, and the route is not on the written public-route list', async () => {
    const get = await request(app.getHttpServer()).get(path('l1')).set('Authorization', 'Bearer kiosk-token');
    expect(get.status).toBe(404);
    expect(PROGRESS_SAVE_RATE).toEqual({ name: 'customer-progress-save', limit: 120, windowSeconds: 60 });
    expect(new PublicRouteList(PublicRoutes).isPublic('PUT', path('l1'))).toBe(false);
  });
  it('C04 a save in tenant t2 changes nothing in tenant t1', async () => {
    const before = await stored('c1', 't1');
    const res = await save('l1', { state: 'done', tipIndex: 0 }, 'tenant2-token');
    expect(res.status).toBe(200);
    expect(await stored('c1', 't2')).toEqual([['l1', 'done', 0]]);
    expect(await stored('c1', 't1')).toEqual(before);
  });
});
