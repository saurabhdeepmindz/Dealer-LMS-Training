/**
 * @file    learning-api.world.ts
 * @module  Tests
 * @story   US-CUS03-002, US-CUS03-004
 * @subtask ST-CUS03-002-IN-01, ST-CUS03-004-BE-01
 * @tc      supporting test helper
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: builds one running copy of the progress read (API-PRG-02) and the progress save (API-PRG-04) with the real guards, filter, pipe, idempotency interceptor, transaction helper and the real stage and tip rules (StageProgressService, LessonProgressService, StageUnlockPolicy), over in-memory stand-ins for the programme, settings, lessons and stored rows, so the story cases of stage locking and tip rules run over HTTP.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter, StatusTransitionPolicy } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { RlsSession, TenantContext, TransactionHelper } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import {
  InMemoryCertificateState, InMemoryLessonReader, InMemoryProgrammeSettings, InMemoryProgrammeSource, InMemoryProgressRepository, InMemoryResults, InMemoryStageStateRepository, InMemoryTipStateRepository,
  LaterWinsPolicy, LessonProgressService, NextStepPicker, ProgressSaveService, ProgressService, StageProgressService, StageUnlockPolicy, TipStepPolicy,
} from '@libs/learning';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { PROGRESS_READ_PERMISSION, ProgressController } from '../../apps/customer-api/src/controllers/programme/progress.controller.js';
import { PROGRESS_SAVE_PERMISSION, ProgressSaveController } from '../../apps/customer-api/src/controllers/programme/progress-save.controller.js';
import { ProgressSaveTransformer } from '../../apps/customer-api/src/transformer/progress-save.transformer.js';
import { ProgressTransformer } from '../../apps/customer-api/src/transformer/progress.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const KIOSK = 'kiosk-token';
export const READ_PATH = '/api/customer/v1/programme/progress';
export const savePath = (lesson: string): string => `/api/customer/v1/programme/lessons/${lesson}/progress`;
const part = (partId: string, order: number) => ({ partId, name: `Lesson ${partId}`, order });
const stage = (stageId: string, order: number, name: string, parts: string[]) => ({ stageId, name, order, hidden: false, parts: parts.map((p, i) => part(p, i + 1)) });

/** The programme of every tenant of the world: Awareness (l1 3 tips, l2 2), Education (l3 2, hz 4 and the module hz), Assessment (l4 1). */
export const TIPS: Record<string, number> = { l1: 3, l2: 2, l3: 2, hz: 4, l4: 1 };
export const STAGE_OF: Record<string, string> = { l1: 's1', l2: 's1', l3: 's2', hz: 's2', l4: 's3' };

const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'phone-token': { userId: 'c1', tenantId: 't1' }, 'other-token': { userId: 'c2', tenantId: 't1' },
  'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};

export interface LearningWorld {
  readonly app: INestApplication;
  readonly settings: InMemoryProgrammeSettings;
  readonly source: InMemoryProgrammeSource;
  readonly tips: InMemoryTipStateRepository;
  readonly stageRows: InMemoryStageStateRepository;
  readonly progress: InMemoryProgressRepository;
  readonly certificate: InMemoryCertificateState;
  readonly refusals: Array<{ what: string; actorId?: string; tenantId?: string }>;
  readonly counters: { saves: number };
  /** Makes the next save fail inside the stage recalculation, after the tip write. */
  failStageOnce(): void;
  expire(token: string): void;
  read(token?: string | null): request.Test;
  save(lesson: string, body: unknown, token?: string | null, key?: string): request.Test;
  /** Saves every tip of the lessons as seen, one request each, for the customer of the token. */
  seeAll(lessons: string[], token?: string): Promise<void>;
  tickClock(ms: number): void;
  close(): Promise<void>;
}

export async function buildLearningWorld(): Promise<LearningWorld> {
  const source = new InMemoryProgrammeSource();
  const settings = new InMemoryProgrammeSettings();
  const lessons = new InMemoryLessonReader();
  for (const t of ['t1', 't2']) {
    source.seed(t, { version: 3, stages: [stage('s1', 1, 'Awareness', ['l1', 'l2']), stage('s2', 2, 'Education', ['l3', 'hz']), stage('s3', 3, 'Assessment', ['l4'])] });
    settings.seed(t, { unlockInOrder: t === 't1', modulesOn: [], modelsCovered: [] });
    lessons.seed(t, Object.entries(TIPS).map(([lessonId, tipCount]) => ({ lessonId, stageId: STAGE_OF[lessonId] as string, tipCount })));
  }
  const tips = new InMemoryTipStateRepository();
  const stageRows = new InMemoryStageStateRepository();
  const progress = new InMemoryProgressRepository();
  const results = new InMemoryResults();
  const certificate = new InMemoryCertificateState();
  const refusals: Array<{ what: string; actorId?: string; tenantId?: string }> = [];
  const counters = { saves: 0 };
  let clock = Date.parse('2026-12-28T10:00:00.000Z');
  let n = 0;
  let failStage = false;
  const expired = new Set<string>();
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [PROGRESS_READ_PERMISSION, PROGRESS_SAVE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w || expired.has(token)) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const audit = { async recordRefusal(e: unknown) { refusals.push(e as never); return undefined; } };
  const runner = new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 });
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), audit, runner, 'customer-api');
  const unlock = new StageUnlockPolicy({ source, settings, states: stageRows, runner, audit });
  const stages = new StageProgressService({
    source, settings, lessons, tips, stageStates: stageRows, unlock, transitions: new StatusTransitionPolicy(), picker: new NextStepPicker(),
    now: () => clock, newId: () => `st${(n += 1)}`, kindOfPart: (p) => (p === 'hz' ? 'hazard_scenarios' : undefined),
  });
  const lessonRules = new LessonProgressService({ steps: new TipStepPolicy(), tips, transitions: new StatusTransitionPolicy(), stages: { refresh: async (i) => { if (failStage) { failStage = false; throw new Error('stage service down'); } return stages.refresh(i); } }, locks: stages, now: () => clock, newId: () => `tp${(n += 1)}` });
  const snapshot = () => [tips.rows.map((r) => r), stageRows.rows.map((r) => r), progress.rows.map((r) => r)] as const;
  const database = {
    async transaction<T>(work: (trx: never) => Promise<T>): Promise<T> {
      const [t, s, p] = snapshot();
      try { return await work({ raw: async () => undefined, query: async () => ({ rows: [], rowCount: 0 }) } as never); } catch (e) {
        tips.rows.splice(0, tips.rows.length, ...t); stageRows.rows.splice(0, stageRows.rows.length, ...s); progress.rows.splice(0, progress.rows.length, ...p);
        throw e;
      }
    },
  };
  const saveService = new ProgressSaveService({
    tenant: tenantContext, lessons, transaction: new TransactionHelper(database as never, new RlsSession(tenantContext)), progress, rules: new LaterWinsPolicy(),
    stages: { refresh: async (i) => stages.refresh(i) }, steps: lessonRules, now: () => clock, newId: () => `pg${(n += 1)}`,
  });
  const readService = new ProgressService({ tenant: tenantContext, progress, stages, results, certificate });
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [ProgressController, ProgressSaveController],
    providers: [
      { provide: ProgressService, useValue: readService }, { provide: ProgressTransformer, useValue: new ProgressTransformer() },
      { provide: ProgressSaveService, useValue: { save: async (i: Parameters<ProgressSaveService['save']>[0]) => { counters.saves += 1; return saveService.save(i); } } }, { provide: ProgressSaveTransformer, useValue: new ProgressSaveTransformer() },
    ],
  }).compile();
  const app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => clock }));
  await app.init();
  const world: LearningWorld = {
    app, settings, source, tips, stageRows, progress, certificate, refusals, counters,
    failStageOnce: () => { failStage = true; },
    expire: (token) => { expired.add(token); },
    tickClock: (ms) => { clock += ms; },
    read(token: string | null = KIOSK) {
      const r = request(app.getHttpServer()).get(READ_PATH);
      return token ? r.set('Authorization', `Bearer ${token}`) : r;
    },
    save(lesson: string, body: unknown, token: string | null = KIOSK, key?: string) {
      let r = request(app.getHttpServer()).put(savePath(lesson));
      if (token) r = r.set('Authorization', `Bearer ${token}`);
      if (key) r = r.set('Idempotency-Key', key);
      return r.send(body as object);
    },
    async seeAll(ids, who = KIOSK) {
      for (const id of ids) for (let i = 0; i < (TIPS[id] as number); i += 1) { clock += 1000; await world.save(id, { state: 'seen', tipIndex: i }, who); }
    },
    close: () => app.close(),
  };
  return world;
}
