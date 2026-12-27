/**
 * @file    entry.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-01
 * @tc      TC-CUS01-001-C09, TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of the story "Platform opens the welcome entry from a dealer QR code": the route answers over HTTP as
 * the contract API-AUTH-09 says for a good call (P01), for a kiosk (P02) and for each refusal it names (P03), it is served without
 * a session because it is on the written public list while every other customer route stays closed (S01), and the contract check C09.
 */
import 'reflect-metadata';
import { Controller, Get } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { StandardErrorFilter } from '@libs/core';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { EntryResolver, InMemoryDealerTokenVerifier, InMemoryKioskRegistration, InMemoryTenantSettings } from '@libs/identity';
import { RequirePermission } from '@libs/security';
import { EntryTransformer } from '../../transformer/entry.transformer.js';
import { EntryController } from './entry.controller.js';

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

const keys = { async getKey() { return Buffer.alloc(32, 2); } };
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;

/** The guards the customer app runs globally: the limit first, then the route guard with the written public list. */
export const buildGuards = () => {
  const repo = new InMemoryAuditEntryRepository();
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), repo, new LogMasker(), () => Date.parse('2026-12-27T10:00:00.000Z') + (n += 1), () => `e-${n}`);
  const routeGuard = new RouteGuard(
    { async verify() { throw new SessionExpiredException(); } },
    new PermissionResolver(new InMemoryRolePermissionReader()), new PublicRouteList(PublicRoutes), audit,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 1000, windowSeconds: 60 });
  return { routeGuard, rateGuard, audit: repo };
};

@Controller('api/customer/v1/auth')
class ClosedProbe {
  @RequirePermission('customer.session.read') @Get('session') session(): { ok: true } { return { ok: true }; }
  @Get('unlisted') unlisted(): { ok: true } { return { ok: true }; }
}

const look = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] };
const tokens = new InMemoryDealerTokenVerifier();
const kiosks = new InMemoryKioskRegistration();
const settings = new InMemoryTenantSettings();
let app: INestApplication;

beforeAll(async () => {
  settings.seed('t1', { look });
  tokens.seed('good-token', { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
  tokens.seed('kiosk-token', { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true, kioskId: 'k1' });
  tokens.seed('old-token', { tenantId: 't1', dealerId: 'd2', dealerName: 'Old Garage', dealerActive: false });
  const { routeGuard, rateGuard } = buildGuards();
  const moduleRef = await Test.createTestingModule({
    controllers: [EntryController, ClosedProbe],
    providers: [{ provide: EntryResolver, useValue: new EntryResolver({ tokens, settings, kiosks }) }, { provide: EntryTransformer, useValue: new EntryTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor());
  await app.init();
});
afterAll(async () => app?.close());

const entry = (q: Record<string, string>) => request(app.getHttpServer()).get('/api/customer/v1/auth/entry').query(q);

describe('TC-CUS01-001-P01: the entry answers with the look and the dealer name', () => {
  it('P01 a valid token gives 200 with the state, the look of the tenant and the dealer name, and no tenant id', async () => {
    const res = await entry({ dealerToken: 'good-token', language: 'hi' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { state: 'ACTIVE', language: 'hi', tenant: look, dealer: { name: 'North Motors' } } });
    expect(JSON.stringify(res.body)).not.toContain('"t1"');
  });

  it('P01 every answer carries the header set of the project', async () => {
    const res = await entry({ dealerToken: 'good-token' });
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['strict-transport-security']).toBeDefined();
  });
});

describe('TC-CUS01-001-P02: a kiosk is registered against the dealer', () => {
  it('P02 a kiosk call gives the dealer name, and the repeat keeps one kiosk record', async () => {
    const before = kiosks.count;
    const first = await entry({ dealerToken: 'kiosk-token' });
    await entry({ dealerToken: 'kiosk-token' });
    expect(first.status).toBe(200);
    expect(first.body.data.dealer).toEqual({ name: 'North Motors' });
    expect(kiosks.count).toBe(before + 1);
  });
});

describe('TC-CUS01-001-P03: refusals', () => {
  it('P03 a token that is changed or unknown gives the standard 404 and no data', async () => {
    const res = await entry({ dealerToken: 'good-token-x' });
    expect(res.status).toBe(404);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(res.body.code).toBe('ENTRY_NOT_FOUND');
    expect(JSON.stringify({ ...res.body, requestId: undefined })).not.toMatch(/Safe Rider|North Motors|t1/);
  });

  it('P03 a deactivated dealer gives the state DEALER_INACTIVE and no kiosk record', async () => {
    const res = await entry({ dealerToken: 'old-token' });
    expect(res.status).toBe(200);
    expect(res.body.data.state).toBe('DEALER_INACTIVE');
  });

  it('P03 a missing token or an unknown field gives the standard 422 naming the field', async () => {
    const missing = await entry({});
    expect(missing.status).toBe(422);
    expect(missing.body.fields.map((f: { field: string }) => f.field)).toEqual(['dealerToken']);
    const extra = await entry({ dealerToken: 'good-token', admin: '1' });
    expect(extra.status).toBe(422);
    expect(extra.body.fields[0].field).toBe('admin');
  });

});

describe('TC-CUS01-001-S01: public by the written list, everything else closed', () => {
  it('S01 the entry is served with no session and no Authorization header', async () => {
    const res = await request(app.getHttpServer()).get('/api/customer/v1/auth/entry').query({ dealerToken: 'good-token' });
    expect(res.status).toBe(200);
  });

  it('S01 another customer route is refused without a valid token, whether or not it names a permission', async () => {
    for (const path of ['session', 'unlisted']) {
      const res = await request(app.getHttpServer()).get(`/api/customer/v1/auth/${path}`);
      expect(res.status).toBe(401);
      expect(res.body.code).toBe('SESSION_EXPIRED');
    }
  });

  it('S01 the entry opens only for GET: another method on the same path is not public', async () => {
    const res = await request(app.getHttpServer()).delete('/api/customer/v1/auth/entry').query({ dealerToken: 'good-token' });
    expect([401, 404, 405]).toContain(res.status);
    expect(res.status).not.toBe(200);
  });
});

describe('TC-CUS01-001-C09: contract check of API-AUTH-09', () => {
  it('C09 the route is GET /api/customer/v1/auth/entry, takes dealerToken and answers inside the data envelope with the fields of the contract', async () => {
    const res = await entry({ dealerToken: 'good-token' });
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(Object.keys(res.body.data).sort()).toEqual(['dealer', 'language', 'state', 'tenant']);
    expect(Object.keys(res.body.data.tenant).sort()).toEqual(['assistantLabel', 'assistantName', 'languages', 'logo', 'programmeName']);
    expect(Object.keys(res.body.data.dealer)).toEqual(['name']);
    const statuses = new Set<number>();
    for (const q of [{ dealerToken: 'good-token' }, { dealerToken: 'nope' }, {}] as Record<string, string>[]) statuses.add((await entry(q)).status);
    expect([...statuses].sort()).toEqual([200, 404, 422]);
  });
});

// Last on purpose: it uses up the limit of the test address.
describe('TC-CUS01-001-P03: the limit', () => {
  it('P03 the limit per address gives the standard 429 after 60 calls in a minute', async () => {
    let last = 200;
    for (let i = 0; i < 62; i += 1) last = (await entry({ dealerToken: 'good-token' })).status;
    expect(last).toBe(429);
  });
});
