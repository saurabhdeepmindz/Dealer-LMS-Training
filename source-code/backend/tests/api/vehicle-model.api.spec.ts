/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/vehicle-model.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-IN-01
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @tc      TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S01, TC-CUS03-005-S02, TC-CUS03-005-S03, TC-CUS03-005-C05
 * @slice 5  @action new  @kind test
 *
 * In plain words: the vehicle model story over HTTP on API-PRG-05 with the real guards, pipe, catalogue and transformer: the happy list (covered models first, a covered flag on each), the lesson open that gives general tips for no model or a model not covered, each refusal (no token 401, no right 403, another tenant, a field or page size not allowed 422), and the check that no number, name or internal id appears in any answer.
 */

import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { StandardErrorFilter } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { InMemoryVehicleModelSource, VehicleModelCatalogue } from '@libs/learning';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { VEHICLE_MODEL_READ_PERMISSION, VehicleModelController } from '../../apps/customer-api/src/controllers/programme/vehicle-model.controller.js';
import { VehicleModelTransformer } from '../../apps/customer-api/src/transformer/vehicle-model.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const PATH = '/api/customer/v1/programme/vehicle-models';
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };
const POINTS = [{ title: 'Helmet', note: 'Strap it every ride.' }];
const MODELS = [
  { modelId: 'm3', name: 'Trail 200', covered: false },
  { modelId: 'm2', name: 'City 125', covered: true, pictureId: 'pic-2', points: POINTS },
  { modelId: 'm1', name: 'City 100', covered: true, pictureId: 'pic-1', points: POINTS },
];

let app: INestApplication;
let source: InMemoryVehicleModelSource;
let catalogue: VehicleModelCatalogue;
const refusals: Array<{ what: string; actorId?: string }> = [];

beforeEach(async () => {
  refusals.length = 0;
  source = new InMemoryVehicleModelSource();
  source.seed('t1', MODELS);
  source.seed('t2', [{ modelId: 'x1', name: 'Other tenant model', covered: true }]);
  catalogue = new VehicleModelCatalogue({ source, limits: { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 } });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [VEHICLE_MODEL_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const guard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({ controllers: [VehicleModelController], providers: [{ provide: VehicleModelCatalogue, useValue: catalogue }, { provide: VehicleModelTransformer, useValue: new VehicleModelTransformer() }] }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), guard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await app.init();
});
afterEach(async () => app?.close());

const get = (token: string | null = 'kiosk-token', query = '') => {
  const r = request(app.getHttpServer()).get(PATH + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};
const ids = (res: { body: { data: { models: Array<{ modelId: string }> } } }) => res.body.data.models.map((m) => m.modelId);

describe('TC-CUS03-005-P01 and TC-CUS03-005-P02: the customer\'s model and the chooser', () => {
  it('P01 the lesson open selects the model of the customer when the tenant covers it and gives its picture and points with a note', async () => {
    const choice = await catalogue.openLesson({ tenantId: 't1', modelId: 'm1' });
    expect(choice).toMatchObject({ kind: 'model', countsForStage: true, model: { modelId: 'm1', pictureId: 'pic-1' } });
    expect((choice as unknown as { model: { points: Array<{ note: string }> } }).model.points.every((p) => p.note.length > 0)).toBe(true);
  });

  it('P02 with no model known the chooser lists the covered models first (API-PRG-05) and the customer picks one that is in the list', async () => {
    const res = await get();
    expect(res.status).toBe(200);
    expect(ids(res)).toEqual(['m1', 'm2', 'm3']);
    const picked = res.body.data.models[0].modelId;
    expect(await catalogue.openLesson({ tenantId: 't1', modelId: picked })).toMatchObject({ kind: 'model' });
    expect(await catalogue.openLesson({ tenantId: 't1' })).toMatchObject({ kind: 'general', reason: 'none' });
  });
});

describe('TC-CUS03-005-P03, TC-CUS03-005-P04 and TC-CUS03-005-P05: a model the tenant does not cover', () => {
  it('P03 a model not covered gives general tips (reason not-covered) and the list shows it with covered false', async () => {
    expect(await catalogue.openLesson({ tenantId: 't1', modelId: 'm3' })).toEqual({ kind: 'general', reason: 'not-covered', countsForStage: true });
    expect((await get()).body.data.models).toContainEqual({ modelId: 'm3', name: 'Trail 200', covered: false });
  });

  it('P04 the picker lists the covered models first, so the customer can pick another model', async () => {
    const res = await get('kiosk-token', '?limit=2');
    expect(res.body.data.models.every((m: { covered: boolean }) => m.covered)).toBe(true);
    expect(res.body.data.nextCursor).toBe('2');
  });

  it('P05 general tips count towards the stage: the lesson open says so for no model and for a model not covered', async () => {
    for (const modelId of [undefined, 'm3']) expect(await catalogue.openLesson({ tenantId: 't1', ...(modelId ? { modelId } : {}) })).toMatchObject({ kind: 'general', countsForStage: true });
  });
});

describe('TC-CUS03-005-P06 the vehicle content', () => {
  it('P06 each covered model of the tenant has a picture and a note for each point, and the list never carries them', async () => {
    for (const m of await source.listPublished({ tenantId: 't1' })) if (m.covered) { expect(m.pictureId).toBeTruthy(); expect(m.points?.every((p) => p.note)).toBe(true); }
    expect(JSON.stringify((await get()).body)).not.toMatch(/pictureId|points|note/);
  });
});

describe('TC-CUS03-005-S01 a model id that is not in the tenant list is refused', () => {
  it('S01 a model that is not in the list is refused 422 naming modelId and a model of another tenant is not found', async () => {
    await expect(catalogue.resolve({ tenantId: 't1', modelId: 'nope' })).rejects.toMatchObject({ code: 'VALIDATION_FAILED', status: 422 });
    await expect(catalogue.resolve({ tenantId: 't1', modelId: 'x1' })).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
  });

  it('S01 a model id sent to the list route is refused 422 (the route takes no model field) and nothing is read', async () => {
    const res = await get('kiosk-token', '?modelId=' + 'a'.repeat(10000));
    expect(res.status).toBe(422);
    expect(res.body.fields.map((f: { field: string }) => f.field)).toEqual(['modelId']);
  });
});

describe('TC-CUS03-005-S02 only the model is returned or logged', () => {
  it('S02 no number, name of a person, customer, tenant or internal id appears in any answer, an error body or a header', async () => {
    const happy = await get();
    const refused = await get('kiosk-token', '?limit=500');
    for (const res of [happy, refused, await get(null), await get('norights-token')]) {
      expect(JSON.stringify(res.body) + JSON.stringify({ ...res.headers, etag: '', date: '' })).not.toMatch(/mobile|"c1"|"c3"|"t1"|tenant_id|customer_id|\b9\d{9}\b/);
    }
    expect(Object.keys(happy.body.data).sort()).toEqual(['models', 'nextCursor']);
  });
});

describe('TC-CUS03-005-S03 and TC-CUS03-005-C05: a page size or filter that is not allowed is refused', () => {
  it('S03 a page size or filter that is not allowed is refused 422 with the standard body; the allowed limits pass', async () => {
    for (const q of ['?limit=101', '?limit=0', `?search=${'a'.repeat(51)}`, '?sort=name', '?covered=true']) {
      const res = await get('kiosk-token', q);
      expect(res.status, q).toBe(422);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    }
    expect((await get('kiosk-token', '?limit=100')).status).toBe(200);
  });

  it('C05 no token is refused 401, no right 403 with a security-log entry, the other tenant sees only its own models', async () => {
    expect((await get(null)).status).toBe(401);
    expect((await get('bad-token')).status).toBe(401);
    expect((await get('norights-token')).status).toBe(403);
    expect(refusals.map((r) => r.actorId)).toEqual(['c3']);
    expect(ids(await get('tenant2-token'))).toEqual(['x1']);
    expect((await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
  });
});
