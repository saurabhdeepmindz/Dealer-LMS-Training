/**
 * @file    vehicle-model.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-01
 * @tc      TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03, TC-CUS03-005-C05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route GET /api/customer/v1/programme/vehicle-models over HTTP as the contract API-PRG-05 says, with the real guards, filter, pipe, catalogue and transformer and an in-memory source of models: the signed-in customer gets the models of the own tenant with the covered ones first and a covered flag on each (P01 to P06); a page size, search or field that is not allowed is refused 422 and nothing is read (S03); the route is on the contract path, not public, and rate limited (C05).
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
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { VehicleModelResponseDto } from '../../dtos/programme/vehicle-model-response.dto.js';
import { VehicleModelTransformer } from '../../transformer/vehicle-model.transformer.js';
import { VEHICLE_MODEL_RATE, VEHICLE_MODEL_READ_PERMISSION, VehicleModelController } from './vehicle-model.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };
const POINTS = [{ title: 'Helmet', note: 'Strap it every ride.' }];
const MODELS = [
  { modelId: 'm3', name: 'Trail 200', covered: false },
  { modelId: 'm2', name: 'City 125', covered: true, pictureId: 'pic-2', points: POINTS },
  { modelId: 'm1', name: 'City 100', covered: true, pictureId: 'pic-1', points: POINTS },
];

let app: INestApplication;
let source: InMemoryVehicleModelSource;
let calls = 0;

const build = async (): Promise<INestApplication> => {
  source = new InMemoryVehicleModelSource();
  source.seed('t1', MODELS);
  source.seed('t2', [{ modelId: 'x1', name: 'Other tenant model', covered: true }]);
  const inner = new VehicleModelCatalogue({ source, limits: { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 } });
  const counting = { list: (i: Parameters<VehicleModelCatalogue['list']>[0]) => { calls += 1; return inner.list(i); } };
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [VEHICLE_MODEL_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const moduleRef = await Test.createTestingModule({
    controllers: [VehicleModelController],
    providers: [{ provide: VehicleModelCatalogue, useValue: counting }, { provide: VehicleModelTransformer, useValue: new VehicleModelTransformer() }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await a.init();
  return a;
};

beforeEach(async () => { refusals.length = 0; calls = 0; app = await build(); });
afterEach(async () => app?.close());

const PATH = '/api/customer/v1/programme/vehicle-models';
const get = (token: string | null = 'kiosk-token', query = '', server: INestApplication = app) => {
  const r = request(server.getHttpServer()).get(PATH + query);
  return token ? r.set('Authorization', `Bearer ${token}`) : r;
};
const ids = (res: { body: { data: { models: Array<{ modelId: string }> } } }) => res.body.data.models.map((m) => m.modelId);

describe('TC-CUS03-005-P01 and TC-CUS03-005-P02: the models of the tenant, covered first', () => {
  it('P01 answers 200 {data} with each model as id, name and covered flag, so the customer\'s own model can be selected from the list', async () => {
    const res = await get();
    expect(res.status).toBe(200);
    expect(VehicleModelResponseDto.matches(res.body.data)).toBe(true);
    expect(res.body.data.models).toContainEqual({ modelId: 'm1', name: 'City 100', covered: true });
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(JSON.stringify(res.body)).not.toMatch(/pictureId|points|note|c1|t1|mobile/);
  });

  it('P02 for a customer with no model the chooser lists the covered models first, by name', async () => {
    expect(ids(await get())).toEqual(['m1', 'm2', 'm3']);
  });

  it('P02 a customer of the other tenant sees only the other tenant\'s models', async () => {
    expect(ids(await get('tenant2-token'))).toEqual(['x1']);
  });
});

describe('TC-CUS03-005-P03, TC-CUS03-005-P04 and TC-CUS03-005-P05: a model that is not covered', () => {
  it('P03 a model that is not covered is in the list with covered false, so the lesson shows the notice and the general tips', async () => {
    const res = await get();
    expect(res.body.data.models.find((m: { modelId: string }) => m.modelId === 'm3')).toEqual({ modelId: 'm3', name: 'Trail 200', covered: false });
  });

  it('P04 the picker offers the covered models first so the customer can pick another model', async () => {
    const res = await get('kiosk-token', '?limit=2');
    expect(res.body.data.models.every((m: { covered: boolean }) => m.covered)).toBe(true);
    expect(res.body.data.nextCursor).toBe('2');
  });

  it('P05 the general-tips case needs no model data: a tenant with no covered model still gets a list and the lesson can be completed (nothing here blocks it)', async () => {
    source.seed('t1', [{ modelId: 'm3', name: 'Trail 200', covered: false }]);
    const res = await get();
    expect(res.status).toBe(200);
    expect(ids(res)).toEqual(['m3']);
  });
});

describe('TC-CUS03-005-P06 the vehicle content of each model', () => {
  it('P06 every model the tenant gives has a picture and points with a note; the list shows only id, name and flag and the content stays with the lesson', async () => {
    const stored = await source.listPublished({ tenantId: 't1' });
    for (const m of stored.filter((x) => x.covered)) {
      expect(m.pictureId).toBeTruthy();
      expect(m.points?.every((p) => p.note.length > 0)).toBe(true);
    }
    expect((await get()).body.data.models.every((m: object) => Object.keys(m).length === 3)).toBe(true);
  });

  it('P06 a search and a cursor page through the list', async () => {
    expect(ids(await get('kiosk-token', '?search=city'))).toEqual(['m1', 'm2']);
    expect(ids(await get('kiosk-token', '?limit=1&cursor=1'))).toEqual(['m2']);
  });
});

describe('TC-CUS03-005-S03 a page size or filter that is not allowed is refused', () => {
  it('S03 a page size over 100 or below 1, a search over 50, a bad cursor and any other field are refused 422 and nothing is read', async () => {
    for (const q of ['?limit=101', '?limit=0', '?limit=-5', '?limit=abc', `?search=${'a'.repeat(51)}`, '?cursor=-1', '?cursor=abc', '?sort=name', '?covered=true', '?tenantId=t2', '?pageSize=1000000']) {
      const res = await get('kiosk-token', q);
      expect(res.status, q).toBe(422);
      expect(res.body.code).toBe('VALIDATION_FAILED');
    }
    expect(calls).toBe(0);
  });

  it('S03 the limits themselves are allowed: 100 and a search of 50 characters', async () => {
    expect((await get('kiosk-token', '?limit=100')).status).toBe(200);
    expect((await get('kiosk-token', `?search=${'a'.repeat(50)}`)).status).toBe(200);
  });

  it('S03 no session is refused 401 and a caller without the right 403 with a security-log entry, and nothing is read', async () => {
    expect((await get(null)).status).toBe(401);
    expect((await get('bad-token')).status).toBe(401);
    expect((await get('norights-token')).status).toBe(403);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.actorId).toBe('c3');
    expect(calls).toBe(0);
  });
});

describe('TC-CUS03-005-C05: contract API-PRG-05', () => {
  it('C05 the route is GET on the contract path, is not on the public list and other methods are not served', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH)).toBe(false);
    expect((await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
    expect((await request(app.getHttpServer()).delete(PATH).set('Authorization', 'Bearer kiosk-token')).status).toBe(404);
  });

  it('C05 a failing source gives the standard 500 body without detail', async () => {
    source.failNext(new Error('select * from vehicle_model at pg.Client.query (node_modules/pg/lib/client.js:12)'));
    const res = await get();
    expect(res.status).toBe(500);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(res.body)).not.toMatch(/select|pg\.|node_modules|stack/);
  });

  it('C05 past the rate limit the answer is 429', async () => {
    let last = 0;
    for (let i = 0; i < VEHICLE_MODEL_RATE.limit + 1; i += 1) last = (await get()).status;
    expect(last).toBe(429);
  });
});
