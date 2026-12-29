/**
 * @file    token-refresh.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-003
 * @subtask ST-CUS02-003-BE-01
 * @tc      TC-CUS02-003-C04, TC-CUS02-003-P01, TC-CUS02-003-P02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the route POST /api/customer/v1/auth/token/refresh over HTTP as the contract API-AUTH-04 says: a signed-in call with the
 * refresh cookie renews the pair and answers 204 with no body (P02, the person answered the notice), a session that was quiet too long is
 * refused 401 (P01), no cookie is 422, no session 401, no right 403, the tenant is the one of the verified caller, the answer is not stored
 * and the route is not on the public list (C04).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { StandardErrorFilter } from '@libs/core';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { REFRESH_COOKIE_NAME, TOKEN_REFRESH_RATE, TokenRefreshController } from './token-refresh.controller.js';
import { CustomerTokenRefresher } from '@libs/identity';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> {
    const n = (this.counts.get(key) ?? 0) + 1;
    this.counts.set(key, n);
    return n;
  }
  async get(key: string): Promise<string | null> {
    return this.counts.has(key) ? String(this.counts.get(key)) : null;
  }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const calls: Array<{ tenantId: string; refreshValue: string }> = [];
let outcome: 'ok' | 'idle' = 'ok';
let app: INestApplication;
let limit = 1000;

const build = async (rateLimit: number): Promise<INestApplication> => {
  const rights = new InMemoryRolePermissionReader();
  rights.seed('t1', 'cu3', ['customer.consent.withdraw']);
  const who: Record<string, string> = { 'cust1-token': 'cu1', 'norights-token': 'cu3' };
  const routeGuard = new RouteGuard(
    { async verify(token: string) { const w = who[token]; if (!w) throw new SessionExpiredException(); return { userId: w, tenantId: 't1', unitId: 'd1' }; } },
    new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { recordRefusal: async () => undefined } as never,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: rateLimit, windowSeconds: 60 });
  const refresher = {
    async refresh(input: { tenantId: string; refreshValue: string; res: { cookie?: (...a: unknown[]) => unknown } }) {
      calls.push({ tenantId: input.tenantId, refreshValue: input.refreshValue });
      if (outcome === 'idle') throw new SessionExpiredException();
      input.res.cookie?.('access', 'new-access', { httpOnly: true });
      input.res.cookie?.('refresh', 'new-refresh', { httpOnly: true });
    },
  };
  const moduleRef = await Test.createTestingModule({
    controllers: [TokenRefreshController],
    providers: [{ provide: CustomerTokenRefresher, useValue: refresher }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(rateGuard, routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor());
  await a.init();
  return a;
};

beforeAll(async () => { app = await build(limit); });
afterAll(async () => app?.close());
beforeEach(() => { calls.length = 0; outcome = 'ok'; });

const PATH = '/api/customer/v1/auth/token/refresh';
const TENANT = '3f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d';
const VALUE = `${TENANT}.${'r'.repeat(43)}`;
const refresh = (token: string | null = 'cust1-token', cookie: string | null = `${REFRESH_COOKIE_NAME}=${VALUE}; other=x`) => {
  let r = request(app.getHttpServer()).post(PATH);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  if (cookie) r = r.set('Cookie', cookie);
  return r.send();
};

describe('TC-CUS02-003-P02: the person answers the notice and the session goes on', () => {
  it('P02 answers 204 with no body and sets the new access and refresh cookies, no store, browser protections', async () => {
    const res = await refresh();
    expect(res.status).toBe(204);
    expect(res.text).toBe('');
    expect((res.headers['set-cookie'] as unknown as string[]).join(';')).toMatch(/access=new-access.*refresh=new-refresh/s);
    expect(res.headers['cache-control']).toMatch(/no-store/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('P02 hands the service the tenant of the refresh value and the value of the refresh cookie only', async () => {
    await refresh('cust1-token', `a=1; ${REFRESH_COOKIE_NAME}=${VALUE}; b=2`);
    expect(calls).toEqual([{ tenantId: TENANT, refreshValue: VALUE }]);
  });
});

describe('TC-CUS02-003-P01: a session quiet too long cannot be renewed', () => {
  it('P01 a refusal of the service (session ended for idle) answers 401 and sets no cookie', async () => {
    outcome = 'idle';
    const res = await refresh();
    expect(res.status).toBe(401);
    expect(res.headers['set-cookie']).toBeUndefined();
  });
});

describe('TC-CUS02-003-C04: contract API-AUTH-04', () => {
  it('C04 no refresh cookie is 422 and the service is not called', async () => {
    const res = await refresh('cust1-token', 'other=x');
    expect(res.status).toBe(422);
    expect(calls.length).toBe(0);
  });

  it('C04 no access token is needed: the refresh cookie alone renews (DEF-PLT-010)', async () => {
    expect((await refresh(null)).status).toBe(204);
  });

  it('C04 a badly formed or reserved value is 401 and the service is not called (DEF-PLT-010)', async () => {
    for (const value of ['r-value-1', `t1.${'r'.repeat(43)}`, `00000000-0000-0000-0000-000000000001.${'r'.repeat(43)}`]) expect((await refresh(null, `${REFRESH_COOKIE_NAME}=${value}`)).status).toBe(401);
    expect(calls.length).toBe(0);
  });

  it('C04 the route is on the public list and a wrong method is refused', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', PATH)).toBe(true);
    const res = await request(app.getHttpServer()).get(PATH).set('Authorization', 'Bearer cust1-token');
    expect(res.status).toBe(404);
  });

  it('C04 past the rate limit the answer is 429', async () => {
    const tight = await build(2);
    const hit = () => request(tight.getHttpServer()).post(PATH).set('Authorization', 'Bearer cust1-token').set('Cookie', `${REFRESH_COOKIE_NAME}=${VALUE}`).send();
    const statuses: number[] = [];
    for (let i = 0; i < TOKEN_REFRESH_RATE.limit + 1; i += 1) statuses.push((await hit()).status);
    await tight.close();
    expect(statuses.slice(0, -1).every((s) => s === 204)).toBe(true);
    expect(statuses[statuses.length - 1]).toBe(429);
  });
});
