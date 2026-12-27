/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/lesson-open.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-IN-01
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind test
 */
/**
 * Class RTM: ST-CUS03-003-IN-01 | US-CUS03-003 | API-PRG-03 | supporting test
 * @class LessonOpenApiSpec
 * In plain words: the lesson story over HTTP on API-PRG-03 with the real guards, pipe, lesson open service (over the real content reader, stage lock and tip states) and transformer: the happy case (status, body shape, headers), each refusal (no token 401, no right 403, locked stage 403, another tenant 404, bad input 422) with the standard error body, and the check that no mobile number, name or internal id appears in any answer.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { InMemoryLessonSource, LessonContentReader, TipLanguagePicker } from '@libs/content';
import type { PublishedLessonContent } from '@libs/content';
import { StandardErrorFilter } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { ContentLessonReader, InMemoryProgrammeSettings, InMemoryProgrammeSource, InMemoryStageStateRepository, InMemoryTipStateRepository, InMemoryVehicleModelSource, StageUnlockPolicy, VehicleModelCatalogue } from '@libs/learning';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { LESSON_READ_PERMISSION, LessonController } from '../../apps/customer-api/src/controllers/programme/lesson.controller.js';
import { LessonResponseDto } from '../../apps/customer-api/src/dtos/programme/lesson-response.dto.js';
import { LessonOpenService } from '../../apps/customer-api/src/services/lesson-open.service.js';
import { LessonTransformer } from '../../apps/customer-api/src/transformer/lesson.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const AT = '2026-12-28T10:00:00.000Z';
const SUM = 'a'.repeat(64);
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const PATH = '/api/customer/v1/programme/lessons/';
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };
const pic = (id: string) => ({ fileId: id, checksum: SUM, alt: { en: 'Picture ' + id }, aiGenerated: false });
const tip = (i: number, heading: string) => ({ index: i, kind: 'tip' as const, heading: { en: heading }, text: { en: `Check the ${heading}.` }, picture: pic('p' + i) });
const LESSONS: PublishedLessonContent[] = [
  { lessonId: 'l1', stageId: 's1', name: 'Inspection guide', defaultLanguage: 'en', vehicle: false, tips: ['Brakes', 'Tyres'].map((h, i) => tip(i, h)) },
  { lessonId: 'l3', stageId: 's2', name: 'Family story', defaultLanguage: 'en', vehicle: false, tips: [tip(0, 'Scene')] },
];

let app: INestApplication;
let reads: string[];
let refusals: Array<{ what: string; actorId?: string }>;

beforeEach(async () => {
  reads = []; refusals = [];
  const programme = new InMemoryProgrammeSource();
  const part = (partId: string) => ({ partId, name: 'Lesson ' + partId, order: 1 });
  programme.seed('t1', { version: 1, stages: [{ stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [part('l1')] }, { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [part('l3')] }] });
  programme.seed('t2', { version: 1, stages: [{ stageId: 'x1', name: 'Other', order: 1, hidden: false, parts: [part('l9')] }] });
  const settings = new InMemoryProgrammeSettings();
  for (const t of ['t1', 't2']) settings.seed(t, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const published = new InMemoryLessonSource();
  published.seed('t1', LESSONS);
  published.seed('t2', [{ ...(LESSONS[0] as PublishedLessonContent), lessonId: 'l9', stageId: 'x1', name: 'Other tenant lesson' }]);
  const reader = new LessonContentReader({ source: { async readPublished(i) { reads.push(i.lessonId); return published.readPublished(i); } }, picker: new TipLanguagePicker(), clips: false, media: { resolve: async (i) => new Map(i.files.map((f) => [f.fileId, { address: `/signed-files/${f.fileId}-a`, expiresAt: AT }])) } });
  const unlock = new StageUnlockPolicy({ source: programme, settings, states: new InMemoryStageStateRepository(), runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const service = new LessonOpenService({ lessons: new ContentLessonReader({ programme, lessons: published }), locks: unlock, content: reader, models: new VehicleModelCatalogue({ source: new InMemoryVehicleModelSource(), limits: { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 } }), tips: new InMemoryTipStateRepository(), log: { info: () => undefined } });
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [LESSON_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const guard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({ controllers: [LessonController], providers: [{ provide: LessonOpenService, useValue: service }, { provide: LessonTransformer, useValue: new LessonTransformer() }] }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), guard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(new TenantContext()));
  await app.init();
});
afterEach(async () => app?.close());

const get = (id: string, token: string | null = 'kiosk-token', query = '') => {
  const r = request(app.getHttpServer()).get(PATH + id + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};
const STANDARD = ['code', 'fields', 'message', 'requestId'];

describe('the happy case of API-PRG-03', () => {
  it('answers 200 {data} as the contract says with the headers of a signed-in answer', async () => {
    const res = await get('l1');
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(LessonResponseDto.matches(res.body.data)).toBe(true);
    expect(res.body.data.tips.map((t: { heading: string }) => t.heading)).toEqual(['Brakes', 'Tyres']);
    expect([res.headers['x-content-type-options'], String(res.headers['cache-control'])]).toEqual(['nosniff', expect.stringMatching(/no-store/)]);
  });
});

describe('each refusal gives the standard error body', () => {
  it('no token 401, a bad token 401, no right 403 with a security-log entry', async () => {
    for (const [token, status] of [[null, 401], ['bad-token', 401], ['norights-token', 403]] as const) {
      const res = await get('l1', token);
      expect(res.status).toBe(status);
      expect(Object.keys(res.body).sort()).toEqual(STANDARD);
    }
    expect(refusals.map((r) => r.actorId)).toEqual(['c3']);
    expect(reads).toEqual([]);
  });

  it('a lesson of a stage that is not open is 403 and no tip content is read', async () => {
    const res = await get('l3');
    expect([res.status, Object.keys(res.body).sort()]).toEqual([403, STANDARD]);
    expect(reads).toEqual([]);
  });

  it('a lesson of another tenant and an unknown lesson are 404 and the other tenant sees its own', async () => {
    for (const id of ['l9', 'zz9']) {
      const res = await get(id);
      expect([res.status, Object.keys(res.body).sort()]).toEqual([404, STANDARD]);
    }
    expect((await get('l9', 'tenant2-token')).status).toBe(200);
  });

  it('a field that is not allowed, a language that is not allowed and a bad lesson id are 422 naming the field', async () => {
    for (const q of ['?tenantId=t2', '?language=fr', '?modelId=a%20b']) {
      const res = await get('l1', 'kiosk-token', q);
      expect([res.status, Object.keys(res.body).sort()]).toEqual([422, STANDARD]);
      expect(res.body.fields.length).toBeGreaterThan(0);
    }
    expect((await get('l!1')).status).toBe(422);
  });
});

describe('no personal field or internal id appears in any answer', () => {
  it('the answer, every error body and every header hold no mobile number, name, customer or tenant id, file id or checksum', async () => {
    const all = [await get('l1'), await get('l3'), await get('l9'), await get('l1', null), await get('l1', 'norights-token'), await get('l1', 'kiosk-token', '?x=1')];
    for (const res of all) {
      expect(JSON.stringify(res.body) + JSON.stringify({ ...res.headers, etag: '', date: '' })).not.toMatch(/mobile|"c1"|"c3"|"t1"|"t2"|tenant_id|customer_id|tenantId|customerId|fileId|checksum|\b9\d{9}\b/);
    }
  });
});
