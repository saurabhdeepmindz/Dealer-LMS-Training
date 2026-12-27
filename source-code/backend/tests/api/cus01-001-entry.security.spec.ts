/**
 * @file    cus01-001-entry.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-01
 * @tc      TC-CUS01-001-S01, TC-CUS01-001-S02, TC-CUS01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform opens the welcome entry from a dealer QR code", run over HTTP
 * against the built entry route with the global guards, the standard error filter and the header interceptor, and the in-memory
 * stand-ins for the dealer token, the kiosk and the tenant settings. Results go to docs/releases/R3/sprints/S06/test-results/security/.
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
import { PublicRoutes } from '../../config/public-routes.js';
import { EntryResolver, InMemoryDealerTokenVerifier, InMemoryKioskRegistration, InMemoryTenantSettings } from '@libs/identity';
import { RequirePermission } from '@libs/security';
import { EntryTransformer } from '../../apps/customer-api/src/transformer/entry.transformer.js';
import { EntryController } from '../../apps/customer-api/src/controllers/identity/entry.controller.js';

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
let app: INestApplication;

beforeAll(async () => {
  const settings = new InMemoryTenantSettings();
  settings.seed('t1', { look });
  tokens.seed('good-token', { tenantId: 't1', dealerId: 'd1', dealerName: 'North Motors', dealerActive: true });
  const { routeGuard, rateGuard } = buildGuards();
  const moduleRef = await Test.createTestingModule({
    controllers: [EntryController, ClosedProbe],
    providers: [{ provide: EntryResolver, useValue: new EntryResolver({ tokens, settings, kiosks: new InMemoryKioskRegistration() }) }, { provide: EntryTransformer, useValue: new EntryTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor());
  await app.init();
});
afterAll(async () => app?.close());

const entry = (q: Record<string, string>) => request(app.getHttpServer()).get('/api/customer/v1/auth/entry').query(q);

describe('US-CUS01-001 security tests', () => {
  /**
   * @tc TC-CUS01-001-S01
   * @ac AC-US-CUS01-001-04
   * @owasp AC-SEC-CUS-01-01
   * Given the entry is requested without any session, when API-AUTH-09 is called, then it is served because it is on the written public-route list, and no other customer route opens without a valid token.
   */
  it('TC-CUS01-001-S01 the entry is served without a session because it is on the written public-route list, and no other customer route opens without a valid token', async () => {
    expect((await entry({ dealerToken: 'good-token' })).status).toBe(200);
    for (const path of ['session', 'unlisted', 'consent/withdraw', 'profile/language', 'token/refresh', 'session/end']) {
      const res = await request(app.getHttpServer()).get(`/api/customer/v1/auth/${path}`);
      expect([401, 404]).toContain(res.status);
      expect(res.status).not.toBe(200);
    }
    expect((await request(app.getHttpServer()).get('/api/customer/v1/auth/session')).status).toBe(401);
    expect((await request(app.getHttpServer()).get('/api/customer/v1/auth/unlisted')).status).toBe(401);
  });

  /**
   * @tc TC-CUS01-001-S02
   * @ac AC-US-CUS01-001-05
   * @owasp AC-SEC-CUS-01-02
   * Given a dealer token that was changed by hand, when the entry is requested, then no tenant or dealer data is returned and the answer is the standard error.
   */
  it('TC-CUS01-001-S02 a dealer token changed by hand returns no tenant or dealer data and the standard error', async () => {
    for (const changed of ['good-token-', 'good-tokeN', 'good-toke', 'xgood-token', 'GOOD-TOKEN', 'good-token.extra']) {
      const res = await entry({ dealerToken: changed });
      expect(res.status).toBe(404);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
      expect(JSON.stringify({ ...res.body, requestId: undefined })).not.toMatch(/Safe Rider|North Motors|Asha|logo|t1|d1/);
    }
  });

  /**
   * @tc TC-CUS01-001-S03
   * @ac AC-US-CUS01-001-06
   * @owasp AC-SEC-CUS-01-03
   * Given a dealer token or language value with script text or line breaks, when the entry is requested, then it is treated as plain text and nothing runs or is added to a header.
   */
  it('TC-CUS01-001-S03 script text or line breaks in the dealer token or language are plain text and never reach a header', async () => {
    const hostile = ['<script>alert(1)</script>', 'good-token\r\nX-Evil: 1', 'good-token%0d%0aX-Evil: 1', 'a%0aSet-Cookie: s=1'];
    for (const bad of hostile) {
      const res = await entry({ dealerToken: bad });
      expect([404, 422]).toContain(res.status);
      expect(res.headers['x-evil']).toBeUndefined();
      expect(res.headers['set-cookie']).toBeUndefined();
      expect(JSON.stringify(res.body)).not.toMatch(/<script>|X-Evil/);
    }
    const lang = await entry({ dealerToken: 'good-token', language: 'hi\r\nX-Evil: 1' });
    expect(lang.status).toBe(422);
    expect(lang.headers['x-evil']).toBeUndefined();
    expect(tokens.asked.every((t) => !/[\r\n<>]/.test(t))).toBe(true);
  });
});
