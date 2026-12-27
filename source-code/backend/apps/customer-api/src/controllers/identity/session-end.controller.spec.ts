/**
 * @file    session-end.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-002
 * @subtask ST-CUS02-002-BE-01
 * @tc      TC-CUS02-002-C05, TC-CUS02-002-J01, TC-CUS02-002-J02, TC-CUS02-002-J03, TC-CUS02-002-J04, TC-CUS02-002-J05, TC-CUS02-002-P01, TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-P04, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the route POST /api/customer/v1/auth/session/end over HTTP as the contract API-AUTH-05 says: the call (from the menu, from the notice or by the
 * counter, and its retry) ends the session of the token on the server through the one shared end (revoked, audited), clears both cookies and answers 204 with no
 * body; only the session family of the token ends (another device of the same customer stays), no progress is touched, the old access value is refused afterwards,
 * a repeat has no second effect, a revoked value from another device is refused, and a new sign-in gives a new working session.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, SessionEnd, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { CustomerSessionService, InMemorySessionRepository, Session, SessionExpiredException, SessionRepository, SessionService } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, SessionGuard } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { SESSION_END_PERMISSION, SESSION_END_RATE, SessionEndController } from './session-end.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const T0 = Date.parse('2026-12-27T10:00:00.000Z');
const at = (ms: number) => new Date(ms).toISOString();
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const TOKENS: Record<string, { userId: string; sessionId: string }> = {
  'tok-s1': { userId: 'cu1', sessionId: 's1' }, 'tok-s2': { userId: 'cu1', sessionId: 's2' }, 'tok-s3': { userId: 'cu2', sessionId: 's3' },
  'tok-s4': { userId: 'cu1', sessionId: 's4' }, 'tok-no': { userId: 'cu9', sessionId: 's9' },
};
const row = (id: string, owner: string, family: string) => Session.from({ id, tenant_id: 't1', owner_id: owner, family_id: family, refresh_hash: id.replace(/\D/g, '').padStart(64, '0'), status: 'active', issued_at: at(T0 - 60_000), last_seen_at: at(T0), absolute_expires_at: at(T0 + 8 * 3600_000), ended_reason: null });

let app: INestApplication;
let repo: InMemorySessionRepository;
let audit: Array<Record<string, unknown>>;
let cleared: number;
let bodies: Map<string, unknown>;

const build = async (rate: number) => {
  repo = new InMemorySessionRepository();
  audit = [];
  cleared = 0;
  bodies = new Map();
  await repo.insert(row('s1', 'cu1', 'f1'));
  await repo.insert(row('s2', 'cu1', 'f2'));
  await repo.insert(row('s3', 'cu2', 'f3'));
  await repo.insert(row('s9', 'cu9', 'f9'));
  const rights = new InMemoryRolePermissionReader();
  for (const who of ['cu1', 'cu2']) rights.seed('t1', who, [SESSION_END_PERMISSION]);
  rights.seed('t1', 'cu9', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const c = TOKENS[token]; if (!c) throw new SessionExpiredException(); return { ...c, tenantId: 't1', unitId: 'd1' }; };
  const ender = new SessionEnd(repo, { async record(e) { audit.push(e as Record<string, unknown>); } }, { run: (w) => w() });
  const sessionService = new SessionService(repo, { async create() { return { value: 'v', stored: '9'.padStart(64, '0') }; } }, { async issue() { return 'a'; } }, ender, () => T0, { idleSeconds: 3600, absoluteSeconds: 28800 });
  const writer = { write() { /* not used */ }, clear(res: unknown) { cleared += 1; (res as { append(a: string, b: string): void }).append('Set-Cookie', 'x=; Max-Age=0'); } };
  const customerSessions = new CustomerSessionService({ sessions: { issue: async () => { throw new Error('not used'); } }, ender, accessCookie: writer, refreshCookie: writer, settings: { read: async () => ({ idleSeconds: 90, noticeSeconds: 20 }) } });
  const runner = new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 });
  const publicRoutes = new PublicRouteList(PublicRoutes);
  const sessionGuard = new SessionGuard({ verify }, sessionService, publicRoutes, runner, 'customer-api');
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), publicRoutes, { async recordRefusal() { return undefined; } }, runner, 'customer-api');
  const rateGuard = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: rate, windowSeconds: 60 });
  const store: ResultBodyStore = { async put(body) { const ref = `r${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [SessionEndController],
    providers: [{ provide: CustomerSessionService, useValue: customerSessions }, { provide: SessionRepository, useValue: repo }],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(rateGuard, sessionGuard, routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => T0 }));
  await a.init();
  return a;
};

beforeAll(async () => { app = await build(1000); });
afterAll(async () => app?.close());
beforeEach(async () => { await app.close(); app = await build(1000); });

const PATH = '/api/customer/v1/auth/session/end';
const exit = (token: string | null = 'tok-s1', key?: string, server: INestApplication = app) => {
  let r = request(server.getHttpServer()).post(PATH);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send();
};
const statusOf = async (id: string) => (await repo.findById('t1', id))?.status;

describe('TC-CUS02-002-P01 and TC-CUS02-002-J01: the end from the menu', () => {
  it('P01 ends the session on the server, answers 204 with no body, clears both cookies and writes one audit entry', async () => {
    const res = await exit();
    expect(res.status).toBe(204);
    expect(res.text).toBe('');
    expect(cleared).toBe(2);
    expect(await statusOf('s1')).toBe('revoked');
    expect(audit).toHaveLength(1);
    expect(String(audit[0]?.what)).toContain('sign-out');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-J02 and TC-CUS02-002-J03: the end from the notice and by the counter use the same call', () => {
  it('P02 the notice exit and P03 the counter end are the same call: each ends the session of its token at once', async () => {
    expect((await exit('tok-s1')).status).toBe(204);
    expect((await exit('tok-s3')).status).toBe(204);
    expect(await statusOf('s1')).toBe('revoked');
    expect(await statusOf('s3')).toBe('revoked');
    expect(audit).toHaveLength(2);
  });
});

describe('TC-CUS02-002-P04 and TC-CUS02-002-J04: the end made again when the connection works again', () => {
  it('P04 the first call ends the session once; the retry has no second effect (no second audit, the screen sees ended)', async () => {
    const first = await exit('tok-s1', 'retry-key-00000001');
    const again = await exit('tok-s1', 'retry-key-00000001');
    expect(first.status).toBe(204);
    expect(again.status).toBe(401);
    expect(audit).toHaveLength(1);
    expect(cleared).toBe(2);
  });
});

describe('TC-CUS02-002-P05 and TC-CUS02-002-J05: the end touches no progress and only its own session', () => {
  it('P05 the end changes the session rows only: the other session of the same customer on another device stays active', async () => {
    await exit('tok-s1');
    expect(await statusOf('s2')).toBe('active');
    expect((await exit('tok-s2')).status).toBe(204);
  });
  it('P05 the controller depends on the session lookup and the shared end only, so it cannot reach a progress row', () => {
    const params = (Reflect.getMetadata('design:paramtypes', SessionEndController) as unknown[]) ?? [];
    expect(params.length).toBe(2);
  });
});

describe('TC-CUS02-002-S01: the old values are refused after the exit', () => {
  it('S01 the same access value is refused 401 after the end and an audit entry for the end exists', async () => {
    await exit('tok-s1');
    expect((await exit('tok-s1')).status).toBe(401);
    expect(audit.some((e) => e.kind === 'session-end')).toBe(true);
  });
});

describe('TC-CUS02-002-S02: exit sent twice has no second effect', () => {
  it('S02 a double tap with the same Idempotency-Key ends once and writes one audit entry', async () => {
    const [a, b] = await Promise.all([exit('tok-s1', 'double-tap-key-0001'), exit('tok-s1', 'double-tap-key-0001')]);
    expect([a.status, b.status].filter((s) => s === 204).length).toBeGreaterThanOrEqual(1);
    expect(audit).toHaveLength(1);
    expect(await statusOf('s1')).toBe('revoked');
  });
});

describe('TC-CUS02-002-S03: a revoked value from another device is refused, a new sign-in works', () => {
  it('S03 after the end the revoked token is refused from any device; a new session gives a new working value', async () => {
    await exit('tok-s1');
    expect((await exit('tok-s1')).status).toBe(401);
    await repo.insert(row('s4', 'cu1', 'f4'));
    expect((await exit('tok-s4')).status).toBe(204);
  });
});

describe('TC-CUS02-002-C05: contract API-AUTH-05', () => {
  it('C05 no session 401, no right 403, bad Idempotency-Key 400 (refused by the idempotency interceptor, contract BadRequest), none of them ends a session', async () => {
    expect((await exit(null)).status).toBe(401);
    expect((await exit('tok-no')).status).toBe(403);
    expect((await exit('tok-s1', 'short')).status).toBe(400);
    expect(await statusOf('s1')).toBe('active');
    expect(audit).toHaveLength(0);
  });
  it('C05 the route is not on the public list and past the rate limit the answer is 429', async () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', PATH)).toBe(false);
    const tight = await build(1000);
    const codes: number[] = [];
    for (let i = 0; i < SESSION_END_RATE.limit + 1; i += 1) codes.push((await exit('tok-no', undefined, tight)).status);
    await tight.close();
    expect(codes[codes.length - 1]).toBe(429);
  });
});
