/**
 * @file    profile.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-006
 * @subtask ST-CUS01-006-BE-01
 * @tc      TC-CUS01-006-C10, TC-CUS01-006-P01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of the story "Platform saves the customer's language": the route PATCH profile/language answers over HTTP as the contract
 * API-AUTH-10 says for a good call (P01) and for each refusal it names (no session 401, wrong value or unlisted field 422, no profile 404, no right 403),
 * the language is saved on the profile of the caller only and the next sign-in reads it, a repeat with the same key has no second effect, and the contract
 * check C10 (path, method, envelope, statuses).
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { CustomerProfileService, InMemoryCustomerRepository, SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { ProfileController } from './profile.controller.js';
import { ProfileLanguageTransformer } from '../../transformer/profile-language.transformer.js';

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
const row = (id: string, code: string, hash: string, tenant = 't1') => ({
  id, tenant_id: tenant, customer_code: code, dealer_id: 'd1', name_encrypted: 'k1.iv.name', mobile_encrypted: 'k1.iv.mobile', mobile_hash: hash, language: 'en', created_at: '2026-12-27T10:00:00.000Z',
});

const tenantContext = new TenantContext();
const customers = new InMemoryCustomerRepository();
const bodies = new Map<string, unknown>();
const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
const updates: string[] = [];
let app: INestApplication;
const WHO: Record<string, string> = { 'cust1-token': 'cu1', 'cust2-token': 'cu2', 'ghost-token': 'ghost', 'norights-token': 'cu3' };

beforeAll(async () => {
  await customers.insert('t1', row('cu1', 'C-0001', 'h1'));
  await customers.insert('t1', row('cu2', 'C-0002', 'h2'));
  await customers.insert('t1', row('cu3', 'C-0003', 'h3'));
  const real = customers.setLanguage.bind(customers);
  customers.setLanguage = async (...a) => { updates.push(a.join('|')); return real(...a); };
  const rights = new InMemoryRolePermissionReader();
  for (const who of ['cu1', 'cu2', 'ghost']) rights.seed('t1', who, ['customer.profile.language']);
  rights.seed('t1', 'cu3', ['customer.consent.withdraw']);
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), new InMemoryAuditEntryRepository(), new LogMasker(), () => Date.parse('2026-12-27T10:00:00.000Z') + (n += 1), () => `e-${n}`);
  const routeGuard = new RouteGuard(
    { async verify(token: string) { const who = WHO[token]; if (!who) throw new SessionExpiredException(); return { userId: who, tenantId: 't1', unitId: 'd1' }; } },
    new PermissionResolver(rights), new PublicRouteList(PublicRoutes), audit,
    new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api',
  );
  const rateGuard = new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 1000, windowSeconds: 60 });
  const service = new CustomerProfileService({ customers, tenant: tenantContext });
  const moduleRef = await Test.createTestingModule({
    controllers: [ProfileController],
    providers: [{ provide: CustomerProfileService, useValue: service }, { provide: ProfileLanguageTransformer, useValue: new ProfileLanguageTransformer() }],
  }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(rateGuard, routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => Date.parse('2026-12-27T10:00:00.000Z') }));
  await app.init();
});
afterAll(async () => app?.close());

const PATH = '/api/customer/v1/auth/profile/language';
const save = (body: unknown, who: string | null = 'cust1-token', key?: string) => {
  let r = request(app.getHttpServer()).patch(PATH);
  if (who) r = r.set('Authorization', `Bearer ${who}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send(body as object);
};
const languageOf = async (id: string) => (await customers.findById('t1', id))?.language;

describe('TC-CUS01-006-P01: the language is saved and the next sign-in returns it', () => {
  it('P01 saves Hindi for the caller and answers 200 {data:{language}} with the browser protections', async () => {
    const res = await save({ language: 'hi' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { language: 'hi' } });
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(await languageOf('cu1')).toBe('hi');
  });

  it('P01 the next sign-in reads the saved language from the profile of the customer', async () => {
    expect((await customers.findById('t1', 'cu1'))?.language).toBe('hi');
    expect((await save({ language: 'en' })).body).toEqual({ data: { language: 'en' } });
    expect(await languageOf('cu1')).toBe('en');
  });

  it('P01 changes only the profile of the caller: another customer is untouched, and a customer id in the body is refused', async () => {
    await save({ language: 'hi' }, 'cust1-token');
    expect(await languageOf('cu2')).toBe('en');
    const res = await save({ language: 'hi', customerId: 'cu2' }, 'cust1-token');
    expect(res.status).toBe(422);
    expect(res.body.fields.map((f: { field: string }) => f.field)).toEqual(['customerId']);
    expect(await languageOf('cu2')).toBe('en');
    expect((await save({ language: 'hi' }, 'cust2-token')).status).toBe(200);
    expect(await languageOf('cu2')).toBe('hi');
  });

  it('P01 a repeat of the same value gives the same answer and makes no second update', async () => {
    await save({ language: 'en' }, 'cust2-token');
    const before = updates.length;
    const again = await save({ language: 'en' }, 'cust2-token');
    expect(again.status).toBe(200);
    expect(again.body).toEqual({ data: { language: 'en' } });
    expect(updates.length).toBe(before);
  });

  it('P01 a repeat with the same Idempotency-Key gets the first answer and runs once', async () => {
    const key = 'repeat-key-0000001';
    const first = await save({ language: 'hi' }, 'cust1-token', key);
    const before = updates.length;
    const second = await save({ language: 'hi' }, 'cust1-token', key);
    expect(second.status).toBe(200);
    expect(second.body).toEqual(first.body);
    expect(second.headers['idempotent-replay']).toBe('true');
    expect(updates.length).toBe(before);
  });
});

describe('TC-CUS01-006-P01: the refusals', () => {
  it('P01 without a session the call is refused with 401 and nothing changes', async () => {
    const before = await languageOf('cu1');
    const res = await save({ language: before === 'hi' ? 'en' : 'hi' }, null);
    expect(res.status).toBe(401);
    expect(await languageOf('cu1')).toBe(before);
    expect((await save({ language: 'hi' }, 'unknown-token')).status).toBe(401);
  });

  it('P01 a language other than en or hi, a missing language, an unlisted field or a wrong type gives the standard 422 and changes nothing', async () => {
    const before = await languageOf('cu1');
    for (const body of [{ language: 'fr' }, {}, { language: 'hi', admin: true }, { language: 1 }, { language: 'EN' }, { language: 'en\r\nX: y' }]) {
      const res = await save(body);
      expect(res.status).toBe(422);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
      expect(res.body.code).toBe('VALIDATION_FAILED');
    }
    expect(await languageOf('cu1')).toBe(before);
  });

  it('P01 an Idempotency-Key that is not 16 to 64 plain characters is refused with the standard 400 of the repeat-protection step (the field check of the DTO gives 422, see its spec)', async () => {
    const res = await save({ language: 'hi' }, 'cust1-token', 'short');
    expect(res.status).toBe(400);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  });

  it('P01 a signed-in caller with no profile gets the standard 404 without a name, number or id in the body', async () => {
    const res = await save({ language: 'hi' }, 'ghost-token');
    expect(res.status).toBe(404);
    expect(res.body.code).toBe('PROFILE_NOT_FOUND');
    expect(JSON.stringify(res.body)).not.toMatch(/ghost|C-0001|h1/);
  });

  it('P01 a caller without the right is refused with 403 and nothing changes', async () => {
    const res = await save({ language: 'hi' }, 'norights-token');
    expect(res.status).toBe(403);
    expect(await languageOf('cu3')).toBe('en');
  });

  it('P01 the route is not on the written public-route list', () => {
    const list = new PublicRouteList(PublicRoutes);
    expect(list.isPublic('PATCH', PATH)).toBe(false);
    expect(list.isPublic('GET', '/api/customer/v1/auth/consent-notice')).toBe(true);
  });
});

describe('TC-CUS01-006-C10: contract check of API-AUTH-10', () => {
  it('C10 PATCH /api/customer/v1/auth/profile/language takes language and answers inside the data envelope with language only', async () => {
    const ok = await save({ language: 'hi' }, 'cust1-token', 'contract-key-000001');
    expect(Object.keys(ok.body)).toEqual(['data']);
    expect(Object.keys(ok.body.data)).toEqual(['language']);
    const statuses = new Set<number>([ok.status, (await save({ language: 'hi' }, null)).status, (await save({ language: 'xx' })).status, (await save({ language: 'hi' }, 'ghost-token')).status]);
    expect([...statuses].sort()).toEqual([200, 401, 404, 422]);
  });

  it('C10 only PATCH is served on the path: GET and POST are not routes', async () => {
    const get = await request(app.getHttpServer()).get(PATH).set('Authorization', 'Bearer cust1-token');
    const post = await request(app.getHttpServer()).post(PATH).set('Authorization', 'Bearer cust1-token').send({ language: 'hi' });
    expect([get.status, post.status]).toEqual([404, 404]);
  });
});
