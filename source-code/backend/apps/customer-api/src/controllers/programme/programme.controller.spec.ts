/**
 * @file    programme.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-01
 * @tc      TC-CUS03-001-C01, TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route GET /api/customer/v1/programme over HTTP as the contract API-PRG-01 says: the signed-in customer gets the programme of the own tenant with its tag (P01), in the tenant's names and order (P02) with a new stage shown at once (P03); an unchanged tag answers 304 with no body; a call without a valid session is refused 401 and without the right 403 with a security-log entry (S01); a page size or sort in the query is refused (S04); any failure gives the standard body without stack, query or library names (S05); the route is not public and is rate limited (C01).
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
import { ContentProgrammeSource, InMemoryProgrammeSettings, InMemoryProgrammeSource, ModuleSwitchPolicy, ProgrammeDefinitionService, ProgrammeEtag } from '@libs/learning';
import { MaskedLogger } from '@libs/observability';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { ProgrammeResponseDto } from '../../dtos/programme/programme-response.dto.js';
import { ProgrammeTransformer } from '../../transformer/programme.transformer.js';
import { PROGRAMME_RATE, PROGRAMME_READ_PERMISSION, ProgrammeController } from './programme.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const stage = (id: string, order: number, name: string, extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: [{ partId: `${id}-1`, name: `${name} part`, order: 1 }], ...extra });
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'phone-token': { userId: 'c2', tenantId: 't1' },
  'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};

let app: INestApplication;
let source: InMemoryProgrammeSource;
let settings: InMemoryProgrammeSettings;
let calls = 0;

const build = async (override?: { read: () => Promise<never> }): Promise<INestApplication> => {
  source = new InMemoryProgrammeSource();
  settings = new InMemoryProgrammeSettings();
  source.seed('t1', { version: 7, stages: [stage('s2', 2, 'Know your bike', { minutes: 12 }), stage('s1', 1, 'Before you ride'), stage('s3', 3, 'Hidden stage', { hidden: true })] });
  source.seed('t2', { version: 2, stages: [stage('x1', 1, 'Other tenant stage')] });
  settings.seed('t1', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  settings.seed('t2', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [PROGRAMME_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const real = new ProgrammeDefinitionService({
    tenant: tenantContext, source, settings, etag: new ProgrammeEtag(),
    switches: new ModuleSwitchPolicy({ settings, logger: new MaskedLogger(() => undefined) }),
    runner: new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }),
  });
  const counting = override ?? { read: () => { calls += 1; return real.read(); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [ProgrammeController],
    providers: [{ provide: ProgrammeDefinitionService, useValue: counting }, { provide: ProgrammeTransformer, useValue: new ProgrammeTransformer() }, { provide: ProgrammeEtag, useValue: new ProgrammeEtag() }],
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

const PATH = '/api/customer/v1/programme';
const get = (token: string | null = 'kiosk-token', query = '', server: INestApplication = app, headers: Record<string, string> = {}) => {
  let r = request(server.getHttpServer()).get(PATH + query);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  for (const [k, v] of Object.entries(headers)) r = r.set(k, v);
  return r;
};

describe('TC-CUS03-001-P01: the customer reads the programme of the tenant', () => {
  it('P01 answers 200 {data} with the version, the unlock switch and the stages with name, parts and minutes, in order, with a tag and no customer state', async () => {
    const res = await get();
    expect(res.status).toBe(200);
    expect(ProgrammeResponseDto.matches(res.body.data)).toBe(true);
    expect(res.body.data).toMatchObject({ version: 7, unlockInOrder: true, modules: [] });
    expect(res.body.data.stages.map((s: { stageId: string }) => s.stageId)).toEqual(['s1', 's2']);
    expect(res.body.data.stages[1]).toMatchObject({ name: 'Know your bike', minutes: 12, parts: [{ partId: 's2-1', name: 'Know your bike part', order: 1 }] });
    expect(res.headers.etag).toMatch(/^"[0-9a-f]{32}"$/);
    expect(res.headers['cache-control']).toBe('private, max-age=0, must-revalidate');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(JSON.stringify(res.body)).not.toMatch(/mobile|tenant_id|customer_id|"state"|percent|c1/);
  });

  it('P01 two customers of the tenant get the same programme and the same tag; the other tenant gets its own', async () => {
    const a = await get('kiosk-token');
    const b = await get('phone-token');
    expect(b.body).toEqual(a.body);
    expect(b.headers.etag).toBe(a.headers.etag);
    const other = await get('tenant2-token');
    expect(other.body.data.stages.map((s: { stageId: string }) => s.stageId)).toEqual(['x1']);
    expect(other.headers.etag).not.toBe(a.headers.etag);
  });

  it('P01 an unchanged tag answers 304 with no body and the same tag; a stale tag answers 200', async () => {
    const first = await get();
    const same = await get('kiosk-token', '', app, { 'If-None-Match': first.headers.etag });
    expect(same.status).toBe(304);
    expect(same.text).toBe('');
    expect(same.headers.etag).toBe(first.headers.etag);
    expect((await get('kiosk-token', '', app, { 'If-None-Match': '"00000000000000000000000000000000"' })).status).toBe(200);
  });
});

describe('TC-CUS03-001-P02 and TC-CUS03-001-P03: the tenant\'s own names, order and new stages without a platform change', () => {
  it('P02 a renamed and reordered programme is served in the tenant\'s names and order, with a new tag', async () => {
    const before = await get();
    source.seed('t1', { version: 8, stages: [stage('s1', 2, 'Bike basics'), stage('s2', 1, 'Helmet first')] });
    const after = await get();
    expect(after.body.data.stages.map((s: { name: string }) => s.name)).toEqual(['Helmet first', 'Bike basics']);
    expect(after.headers.etag).not.toBe(before.headers.etag);
  });

  it('P03 a stage the tenant adds shows at the next open and a stage with lessons can be hidden but is not deleted', async () => {
    source.seed('t1', { version: 9, stages: [stage('s1', 1, 'Before you ride'), stage('s2', 2, 'Know your bike', { hidden: true }), stage('s4', 3, 'Night riding')] });
    const res = await get();
    expect(res.body.data.stages.map((s: { name: string }) => s.name)).toEqual(['Before you ride', 'Night riding']);
    expect((await source.readPublished({ tenantId: 't1' })).stages.map((s) => s.stageId)).toContain('s2');
  });
});

describe('TC-CUS03-001-S01: a read without a valid session is refused', () => {
  it('S01 no token and a bad token answer 401 and nothing is read', async () => {
    expect((await get(null)).status).toBe(401);
    expect((await get('bad-token')).status).toBe(401);
    expect(calls).toBe(0);
  });

  it('S01 a caller without the right is refused 403 and a security-log entry is written', async () => {
    const res = await get('norights-token');
    expect(res.status).toBe(403);
    expect(calls).toBe(0);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.what).toContain('GET /api/customer/v1/programme refused');
    expect(refusals[0]?.actorId).toBe('c3');
    expect(JSON.stringify(res.body)).not.toMatch(/stage|version/);
  });
});

describe('TC-CUS03-001-S04: page size and sort are limited to the values of the contract', () => {
  it('S04 a page size, a sort, a tenant or any other query field is refused 422 and nothing is read', async () => {
    for (const q of ['?limit=500', '?sort=name', '?pageSize=1000000', '?tenantId=t2']) {
      const res = await get('kiosk-token', q);
      expect(res.status, q).toBe(422);
      expect(res.body.code).toBe('VALIDATION_FAILED');
    }
    expect(calls).toBe(0);
  });
});

describe('TC-CUS03-001-S05: a failure gives the standard body with no stack, query or library name', () => {
  it('S05 a door that fails gives the standard 500 without the detail', async () => {
    const broken = await build({ read: async () => { throw new Error('select * from stage where tenant_id = 1 at pg.Client.query (node_modules/pg/lib/client.js:12)'); } });
    const res = await get('kiosk-token', '', broken);
    await broken.close();
    expect(res.status).toBe(500);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(res.body)).not.toMatch(/select|pg\.|node_modules|stack|at /);
  });

  it('S05 a failed lookup of the source refuses with the standard 403 body and shows no stage', async () => {
    source.failNext(new Error('content service down: postgres connection refused'));
    const res = await get();
    expect(res.status).toBe(403);
    expect(JSON.stringify(res.body)).not.toMatch(/postgres|content service|stage|version/);
  });
});

describe('TC-CUS03-001-C01: contract API-PRG-01', () => {
  it('C01 the route is GET on the contract path, is not on the public list and other methods are not served', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH)).toBe(false);
    expect((await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer kiosk-token').send({})).status).toBe(404);
    expect((await request(app.getHttpServer()).delete(PATH).set('Authorization', 'Bearer kiosk-token')).status).toBe(404);
  });

  it('C01 past the rate limit the answer is 429', async () => {
    const tight = await build();
    let last = 0;
    for (let i = 0; i < PROGRAMME_RATE.limit + 1; i += 1) last = (await get('kiosk-token', '', tight)).status;
    await tight.close();
    expect(last).toBe(429);
  });
});
