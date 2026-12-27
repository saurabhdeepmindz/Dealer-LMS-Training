/**
 * @file    session.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-01
 * @tc      TC-CUS02-001-C06, TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the route GET /api/customer/v1/auth/session over HTTP as the contract API-AUTH-06 says: the kiosk gets the name, the language and the idle and
 * notice times of the tenant (P01), a phone gets its own times (P02), a change of the tenant times shows at the next read (P03), a call without a valid session
 * is refused 401 and a caller without the right 403 with a security-log entry (S02), the customer and session are the ones of the verified token and never a
 * request field, the answer is not stored and has no mobile number, and the route is not on the public list (C06).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { StandardErrorFilter } from '@libs/core';
import { CustomerSessionReader, SessionExpiredException, SessionNotFoundException } from '@libs/identity';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RouteGuard, SecurityHeadersInterceptor, SessionGuard } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { SessionReadTransformer } from '../../transformer/session-read.transformer.js';
import { SESSION_READ_PERMISSION, SessionController } from './session.controller.js';

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const reads: Array<{ sessionId: string; customerId: string }> = [];
let times = { idleSeconds: 90, noticeSeconds: 20 };
let missing = false;
let app: INestApplication;

const TOKENS: Record<string, { userId: string; tenantId: string; unitId: string; sessionId: string; kind: 'kiosk' | 'phone' }> = {
  'kiosk-token': { userId: 'cu1', tenantId: 't1', unitId: 'd1', sessionId: 's1', kind: 'kiosk' },
  'phone-token': { userId: 'cu2', tenantId: 't1', unitId: 'd1', sessionId: 's2', kind: 'phone' },
  'norights-token': { userId: 'cu3', tenantId: 't1', unitId: 'd1', sessionId: 's3', kind: 'kiosk' },
};

beforeAll(async () => {
  const rights = new InMemoryRolePermissionReader();
  for (const who of ['cu1', 'cu2']) rights.seed('t1', who, [SESSION_READ_PERMISSION]);
  rights.seed('t1', 'cu3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const c = TOKENS[token]; if (!c) throw new SessionExpiredException(); return c; };
  const runner = new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 });
  const publicRoutes = new PublicRouteList(PublicRoutes);
  const sessionGuard = new SessionGuard({ verify }, { async validate() { return {}; } }, publicRoutes, runner, 'customer-api');
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), publicRoutes, { async recordRefusal(e) { refusals.push(e as never); } }, runner, 'customer-api');
  const reader = {
    async read(input: { sessionId: string; customerId: string }) {
      reads.push(input);
      if (missing) throw new SessionNotFoundException();
      const phone = input.sessionId === 's2';
      return { customerId: phone ? 'C-0002' : 'C-0001', name: phone ? 'Sunita' : 'Ravi', language: phone ? 'hi' : 'en', idleSeconds: phone ? 120 : times.idleSeconds, noticeSeconds: phone ? 30 : times.noticeSeconds, expiresAt: '2026-12-27T18:00:00.000Z', deviceKind: phone ? 'phone' as const : 'kiosk' as const };
    },
  };
  const moduleRef = await Test.createTestingModule({
    controllers: [SessionController],
    providers: [{ provide: CustomerSessionReader, useValue: reader }, { provide: SessionReadTransformer, useValue: new SessionReadTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(sessionGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor());
  await app.init();
});
afterAll(async () => app?.close());
beforeEach(() => { reads.length = 0; refusals.length = 0; missing = false; times = { idleSeconds: 90, noticeSeconds: 20 }; });

const PATH = '/api/customer/v1/auth/session';
const read = (token: string | null = 'kiosk-token', query = '') => {
  let r = request(app.getHttpServer()).get(PATH + query);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
};

describe('TC-CUS02-001-P01: the kiosk reads the times of the tenant', () => {
  it('P01 answers 200 {data} with name, language and the idle and notice seconds, no mobile number, not stored', async () => {
    const res = await read();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { customerId: 'C-0001', name: 'Ravi', language: 'en', idleSeconds: 90, noticeSeconds: 20, expiresAt: '2026-12-27T18:00:00.000Z', deviceKind: 'kiosk' } });
    expect(JSON.stringify(res.body)).not.toMatch(/mobile|token|secret/i);
    expect(res.headers['cache-control']).toMatch(/no-store/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('TC-CUS02-001-P02: a phone reads its own times', () => {
  it('P02 the answer for a phone session carries the phone times and the device kind', async () => {
    const res = await read('phone-token');
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ idleSeconds: 120, noticeSeconds: 30, deviceKind: 'phone' });
  });
});

describe('TC-CUS02-001-P03: a change of the tenant times shows at the next read', () => {
  it('P03 the next read returns the new values', async () => {
    expect((await read()).body.data).toMatchObject({ idleSeconds: 90, noticeSeconds: 20 });
    times = { idleSeconds: 150, noticeSeconds: 40 };
    expect((await read()).body.data).toMatchObject({ idleSeconds: 150, noticeSeconds: 40 });
  });
});

describe('TC-CUS02-001-S02: a read without a valid session is refused', () => {
  it('S02 no token, a bad token and a token of an ended session answer 401 and the reader is not called', async () => {
    expect((await read(null)).status).toBe(401);
    expect((await read('bad-token')).status).toBe(401);
    expect(reads.length).toBe(0);
  });

  it('S02 a caller without the right is refused 403 and a security-log entry is written', async () => {
    const res = await read('norights-token');
    expect(res.status).toBe(403);
    expect(reads.length).toBe(0);
    expect(refusals.length).toBe(1);
    expect(refusals[0]?.what).toContain('GET /api/customer/v1/auth/session refused');
    expect(refusals[0]?.actorId).toBe('cu3');
  });

  it('S02 the customer and the session are those of the token: a customerId or sessionId in the query changes nothing', async () => {
    await read('kiosk-token', '?customerId=cu2&sessionId=s2');
    expect(reads).toEqual([{ sessionId: 's1', customerId: 'cu1' }]);
  });
});

describe('TC-CUS02-001-C06: contract API-AUTH-06', () => {
  it('C06 the route is GET on the contract path and is not on the public list', () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PATH)).toBe(false);
  });

  it('C06 a session that is gone answers the standard 404 error without detail', async () => {
    missing = true;
    const res = await read();
    expect(res.status).toBe(404);
    expect(res.body.code ?? res.body.error?.code).toBe('SESSION_NOT_FOUND');
  });

  it('C06 other methods on the path are not served', async () => {
    const res = await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer kiosk-token').send({});
    expect(res.status).toBe(404);
  });
});
