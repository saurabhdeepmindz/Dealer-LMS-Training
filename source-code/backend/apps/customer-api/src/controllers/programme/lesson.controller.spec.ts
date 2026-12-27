/**
 * @file    lesson.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-01
 * @tc      TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15, TC-CUS03-003-C03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route GET /api/customer/v1/programme/lessons/{lessonId} over HTTP as the contract API-PRG-03 says, with the real guards, filter, pipe, lesson open service (over the real content reader, stage lock and tip states) and transformer and in-memory stand-ins: the signed-in customer gets the lesson of the own tenant with tips, signed picture addresses, alternative text, AI flag, language fallback, read-aloud fallback, helmet items, story scenes and reward link (P01 to P15); a lesson of a locked stage is refused 403 with no content, another tenant's lesson is 404, a bad input is 422; the route is on the contract path, not public, not cacheable and rate limited (C03).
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
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { LessonResponseDto } from '../../dtos/programme/lesson-response.dto.js';
import { LessonOpenService } from '../../services/lesson-open.service.js';
import { LessonTransformer } from '../../transformer/lesson.transformer.js';
import { LESSON_RATE, LESSON_READ_PERMISSION, LessonController } from './lesson.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const AT = '2026-12-28T10:00:00.000Z';
const SUM = 'a'.repeat(64);
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const pic = (id: string, ai = false) => ({ fileId: id, checksum: SUM, alt: { en: 'Picture ' + id }, aiGenerated: ai });
const choice = (id: string) => ({ choiceId: id, label: { en: 'Pick ' + id }, result: { en: 'Result ' + id } });
const part = (partId: string, order: number) => ({ partId, name: 'Lesson ' + partId, order });
const guide = ['Brakes', 'Tyres', 'Lamps and horn', 'Mirrors', 'Chain'];
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };

const LESSONS: PublishedLessonContent[] = [
  { lessonId: 'l1', stageId: 's1', name: 'Inspection guide', defaultLanguage: 'en', vehicle: false, tips: guide.map((h, i) => ({ index: i, kind: 'tip' as const, heading: (i === 0 ? { en: h, hi: 'Hindi ' + h } : { en: h }) as Record<string, string>, text: (i === 0 ? { en: `Check the ${h}.`, hi: 'Hindi text' } : { en: `Check the ${h}.` }) as Record<string, string>, picture: pic('p' + i, i === 0), clip: { fileId: 'c' + i, checksum: SUM } })) },
  { lessonId: 'l2', stageId: 's1', name: 'Helmet', defaultLanguage: 'en', vehicle: false, tips: [
    { index: 0, kind: 'myth_or_fact', heading: { en: 'Myth or fact' }, text: { en: 'A cap is enough.' }, picture: pic('h0'), choices: [choice('a'), choice('b')], explanation: { en: 'Only a helmet protects.' } },
    { index: 1, kind: 'fit_guide', heading: { en: 'Fit and strap' }, text: { en: 'Two fingers under the strap.' }, picture: pic('h1') },
    { index: 2, kind: 'isi_check', heading: { en: 'Spot the ISI mark' }, text: { en: 'Find the mark.' }, picture: pic('h2'), choices: [choice('a'), choice('b'), choice('c')], explanation: { en: 'The mark is inside.' } },
  ] },
  { lessonId: 'l3', stageId: 's2', name: 'Family story', defaultLanguage: 'en', vehicle: false, rewardLink: 'https://offers.example.test/child-helmet', tips: [
    { index: 0, kind: 'story_scene', heading: { en: 'Scene 1' }, text: { en: 'Ravi and the helmet.' }, picture: pic('f0'), choices: [choice('a'), choice('b')] },
    { index: 1, kind: 'story_scene', heading: { en: 'Scene 2' }, text: { en: 'The ride home.' }, picture: pic('f1'), choices: [choice('a'), choice('b'), choice('c')] },
  ] },
  { lessonId: 'l4', stageId: 's2', name: 'Your vehicle', defaultLanguage: 'en', vehicle: true, tips: [{ index: 0, kind: 'tip' as const, heading: { en: 'Your bike' }, text: { en: 'Know your bike.' }, picture: pic('v0') }] },
];

let app: INestApplication;
let published: InMemoryLessonSource;
let tips: InMemoryTipStateRepository;
let stageRows: InMemoryStageStateRepository;
let reads: string[];
let logs: unknown[];
let refusals: Array<{ what: string; actorId?: string }>;

const build = async (clips = false): Promise<INestApplication> => {
  const programme = new InMemoryProgrammeSource();
  programme.seed('t1', { version: 1, stages: [{ stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [part('l1', 1), part('l2', 2)] }, { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [part('l3', 1), part('l4', 2)] }] });
  programme.seed('t2', { version: 1, stages: [{ stageId: 'x1', name: 'Other', order: 1, hidden: false, parts: [part('l9', 1)] }] });
  const settings = new InMemoryProgrammeSettings();
  for (const t of ['t1', 't2']) settings.seed(t, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  published = new InMemoryLessonSource();
  published.seed('t1', LESSONS);
  published.seed('t2', [{ ...(LESSONS[0] as PublishedLessonContent), lessonId: 'l9', stageId: 'x1', name: 'Other tenant lesson' }]);
  tips = new InMemoryTipStateRepository();
  stageRows = new InMemoryStageStateRepository();
  const models = new InMemoryVehicleModelSource();
  models.seed('t1', [{ modelId: 'm1', name: 'City 100', covered: true, pictureId: 'mp1', points: [{ title: 'Helmet', note: 'Strap it.' }] }]);
  const reader = new LessonContentReader({ source: { async readPublished(i) { reads.push(i.lessonId); return published.readPublished(i); } }, picker: new TipLanguagePicker(), clips, media: { resolve: async (i) => new Map(i.files.map((f) => [f.fileId, f.fileId.startsWith('gone') ? null : { address: `/signed-files/${f.fileId}-a`, expiresAt: AT }])) } });
  const unlock = new StageUnlockPolicy({ source: programme, settings, states: stageRows, runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const service = new LessonOpenService({ lessons: new ContentLessonReader({ programme, lessons: published }), locks: unlock, content: reader, models: new VehicleModelCatalogue({ source: models, limits: { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 } }), tips, log: { info: (e: unknown) => { logs.push(e); } } });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [LESSON_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({ controllers: [LessonController], providers: [{ provide: LessonOpenService, useValue: service }, { provide: LessonTransformer, useValue: new LessonTransformer() }] }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await a.init();
  return a;
};

beforeEach(async () => { refusals = []; reads = []; logs = []; app = await build(); });
afterEach(async () => app?.close());

const PATH = '/api/customer/v1/programme/lessons/';
const get = (lessonId: string, token: string | null = 'kiosk-token', query = '', server: INestApplication = app) => {
  const r = request(server.getHttpServer()).get(PATH + lessonId + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};
const doneS1 = () => stageRows.upsert('t1', { id: 'row-s1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'done', done_at: AT, updated_at: AT });
const seen = async (lessonId: string, n: number) => { for (let i = 0; i < n; i += 1) await tips.upsert('t1', { id: `c1-${lessonId}-${i}`, tenant_id: 't1', customer_id: 'c1', lesson_id: lessonId, tip_index: i, state: 'seen', updated_at: AT } as never); };
type Tip = { kind: string; heading: string; text: string; usedLanguage: string; pictureAddress: string | null; pictureAlt: string | null; aiGenerated: boolean; clipAddress: string | null; readAloud: boolean; choices?: Array<{ result: string }>; explanation?: string };

describe('TC-CUS03-003-P01 to P08: the lesson with its tips, pictures and clips', () => {
  it('P01 answers 200 {data} as the contract says; a tip whose picture was made by AI carries the AI flag', async () => {
    const res = await get('l1');
    expect(res.status).toBe(200);
    expect(LessonResponseDto.matches(res.body.data)).toBe(true);
    expect(res.body.data.tips[0].aiGenerated).toBe(true);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('P02 a tip whose picture was not made by AI carries no AI flag', async () => {
    expect((await get('l1')).body.data.tips.slice(1).every((t: Tip) => t.aiGenerated === false)).toBe(true);
  });

  it('P03 every picture has a signed address and alternative text from the content version', async () => {
    const tipsOut: Tip[] = (await get('l1')).body.data.tips;
    expect(tipsOut.every((t) => typeof t.pictureAlt === 'string' && t.pictureAlt !== '' && /^\/signed-files\//.test(t.pictureAddress ?? ''))).toBe(true);
  });

  it('P04 the tips are those of the own tenant\'s inspection guide, in order', async () => {
    const out = (await get('l1')).body.data;
    expect(out.tips.map((t: Tip) => t.heading)).toEqual(['Brakes', 'Tyres', 'Lamps and horn', 'Mirrors', 'Chain']);
    expect([out.lessonId, out.stageId, out.name, out.tipCount]).toEqual(['l1', 's1', 'Inspection guide', 5]);
  });

  it('P05 a tip with no Hindi text is shown in the default language and the customer is not blocked', async () => {
    const out: Tip[] = (await get('l1', 'kiosk-token', '?language=hi')).body.data.tips;
    expect([out[0]?.text, out[0]?.usedLanguage, out[1]?.text, out[1]?.usedLanguage]).toEqual(['Hindi text', 'hi', 'Check the Tyres.', 'en']);
  });

  it('P06 a clip that is not available gives the text to be read aloud instead', async () => {
    await app.close();
    app = await build(true);
    published.seed('t1', [{ ...(LESSONS[0] as PublishedLessonContent), tips: (LESSONS[0] as PublishedLessonContent).tips.map((t, i) => (i === 1 ? { ...t, clip: { fileId: 'gone1', checksum: SUM } } : t)) }, ...LESSONS.slice(1)]);
    const out: Tip[] = (await get('l1')).body.data.tips;
    expect([out[0]?.clipAddress, out[0]?.readAloud, out[1]?.clipAddress, out[1]?.readAloud]).toEqual(['/signed-files/c0-a', false, null, true]);
  });

  it('P07 in the first version the tips are text and pictures only', async () => {
    expect((await get('l1')).body.data.tips.every((t: Tip) => t.clipAddress === null && t.readAloud === true)).toBe(true);
  });

  it('P08 every tip has a picture, a heading and a short text and there is no video', async () => {
    const res = await get('l1');
    expect(res.body.data.tips.every((t: Tip) => t.pictureAddress !== null && t.heading !== '' && t.text !== '')).toBe(true);
    expect(JSON.stringify(res.body)).not.toMatch(/video/i);
  });
});

describe('TC-CUS03-003-P09 to P15: the helmet items and the family story', () => {
  it('P09 the helmet module offers myth-or-fact, fit and strap guide and spot-the-ISI-mark, each with text and a picture', async () => {
    const out: Tip[] = (await get('l2')).body.data.tips;
    expect(out.map((t) => t.kind)).toEqual(['myth_or_fact', 'fit_guide', 'isi_check']);
    expect(out.every((t) => t.text !== '' && t.pictureAddress !== null)).toBe(true);
  });

  it('P10 a myth-or-fact and an ISI item give each choice with its result and an explanation', async () => {
    const [item, , isi]: Tip[] = (await get('l2')).body.data.tips;
    expect(item?.choices?.map((c) => c.result)).toEqual(['Result a', 'Result b']);
    expect([item?.explanation, isi?.explanation]).toEqual(['Only a helmet protects.', 'The mark is inside.']);
    expect(JSON.stringify(item)).not.toMatch(/correct/);
  });

  it('P11 the module is complete only when every helmet item is seen', async () => {
    expect((await get('l2')).body.data.complete).toBe(false);
    await seen('l2', 3);
    expect((await get('l2')).body.data.complete).toBe(true);
  });

  it('P12 each story scene has a picture, text and two or three choices that each lead to a result', async () => {
    await doneS1();
    const out: Tip[] = (await get('l3')).body.data.tips;
    expect(out.map((t) => t.choices?.length)).toEqual([2, 3]);
    expect(out.every((t) => t.pictureAddress !== null && t.choices?.every((c) => c.result !== ''))).toBe(true);
  });

  it('P13 opening the story writes nothing and logs no child or choice data', async () => {
    await doneS1();
    const before = [stageRows.rows.length, tips.rows.length];
    await get('l3');
    expect([stageRows.rows.length, tips.rows.length]).toEqual(before);
    expect(JSON.stringify(logs)).not.toMatch(/Ravi|Pick|Result|child/i);
    expect(logs).toEqual([{ event: 'lesson_opened', lessonId: 'l3', tipCount: 2, language: 'en' }]);
  });

  it('P14 the reward link is given when the tenant supplied an offer and is null when not', async () => {
    await doneS1();
    expect((await get('l3')).body.data.rewardLink).toBe('https://offers.example.test/child-helmet');
    expect((await get('l1')).body.data.rewardLink).toBeNull();
  });

  it('P15 the family story is text and pictures inside the Education stage', async () => {
    await doneS1();
    const out = (await get('l3')).body.data;
    expect(out.stageId).toBe('s2');
    expect(out.tips.every((t: Tip) => t.clipAddress === null && t.pictureAddress !== null)).toBe(true);
  });
});

describe('the refusals of the route', () => {
  it('a lesson of a stage that is not open is refused 403 and no tip is read', async () => {
    const res = await get('l3');
    expect(res.status).toBe(403);
    expect(res.body.code).toBe('ACCESS_DENIED');
    expect(reads).toEqual([]);
    expect(JSON.stringify(res.body)).not.toMatch(/Ravi|signed-files/);
  });

  it('a lesson of another tenant or an unknown lesson is 404', async () => {
    for (const id of ['l9', 'zz9']) {
      const res = await get(id);
      expect(res.status, id).toBe(404);
      expect(res.body.code).toBe('NOT_FOUND');
    }
    expect((await get('l9', 'tenant2-token')).status).toBe(200);
  });

  it('a bad lesson id, a language that is not allowed, a model id that is not valid and any other field are refused 422', async () => {
    for (const q of ['?language=fr', '?language=EN', '?modelId=a%20b', `?modelId=${'a'.repeat(65)}`, '?tenantId=t2', '?customerId=c2', '?x=1']) {
      const res = await get('l1', 'kiosk-token', q);
      expect(res.status, q).toBe(422);
      expect(res.body.code).toBe('VALIDATION_FAILED');
    }
    expect((await get('l!1')).status).toBe(422);
    expect(reads).toEqual([]);
  });

  it('a model that is not in the list is refused 422 naming the field', async () => {
    await doneS1();
    const res = await get('l4', 'kiosk-token', '?modelId=zz9');
    expect(res.status).toBe(422);
    expect(JSON.stringify(res.body.fields)).toMatch(/modelId/);
  });

  it('no session is 401 and a caller without the right is 403 with a security-log entry, and nothing is read', async () => {
    expect((await get('l1', null)).status).toBe(401);
    expect((await get('l1', 'bad-token')).status).toBe(401);
    expect((await get('l1', 'norights-token')).status).toBe(403);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.actorId).toBe('c3');
    expect(reads).toEqual([]);
  });
});

describe('TC-CUS03-003-C03: contract API-PRG-03', () => {
  it('C03 the route is GET on the contract path, not public, other methods are not served, and the answer is not cacheable', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH + 'l1')).toBe(false);
    expect((await request(app.getHttpServer()).post(PATH + 'l1').set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
    expect((await request(app.getHttpServer()).delete(PATH + 'l1').set('Authorization', 'Bearer kiosk-token')).status).toBe(404);
    expect(String((await get('l1')).headers['cache-control'])).toMatch(/no-store/);
  });

  it('C03 the answer holds no tenant, customer, file id or checksum', async () => {
    expect(JSON.stringify((await get('l1')).body)).not.toMatch(/"t1"|"c1"|fileId|checksum|tenantId|customerId/);
  });

  it('C03 a failing read gives the standard 500 body without detail', async () => {
    published.readPublished = async () => { throw new Error('select * from lesson at pg.Client.query (node_modules/pg/lib/client.js:12)'); };
    const res = await get('l1');
    expect(res.status).toBe(500);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(res.body)).not.toMatch(/select|pg\.|node_modules|stack/);
  });

  it('C03 past the rate limit the answer is 429', async () => {
    let last = 0;
    for (let i = 0; i < LESSON_RATE.limit + 1; i += 1) last = (await get('l1')).status;
    expect(last).toBe(429);
  });
});
