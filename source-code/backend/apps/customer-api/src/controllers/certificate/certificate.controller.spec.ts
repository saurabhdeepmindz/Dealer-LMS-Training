/**
 * @file    certificate.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-002, US-CUS07-003, US-CUS07-004
 * @subtask ST-CUS07-002-BE-01, ST-CUS07-003-BE-01, ST-CUS07-004-BE-01
 * @tc      TC-CUS07-002-C01, TC-CUS07-002-S01, S02, S03, S06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the routes of the certificate over HTTP as the contracts API-CRT-01, API-CRT-02 and API-CRT-03 say. Own certificate (or the not-yet-earned state) of the
 * signed-in customer with the browser protections and no-store; a call without a valid session is refused 401 with the standard body; a caller without the right is refused
 * 403 with a security-log entry; another tenant's certificate is never shown; the customer is always the one of the session.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import {
  CertificateDesignReader, CertificateDownloadService, CertificateViewService, CheckLinkService, InMemoryAttemptSummary, InMemoryCertificateFileRepository, InMemoryCertificateRepository, InMemoryFileAddress,
  InMemoryFileBytes, InMemoryStageCompletionReader, InMemoryTenantDesign, NotEarnedBuilder, ShareService,
} from '@libs/certificates';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../../../../config/public-routes.js';
import { CertificateTransformer } from '../../transformer/certificate/certificate.transformer.js';
import { PdfAddressTransformer } from '../../transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from '../../transformer/certificate/share.transformer.js';
import { CERTIFICATE_READ_PERMISSION, CertificateController } from './certificate.controller.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const refusals: Array<{ what: string; actorId?: string }> = [];
const audit: Array<Record<string, unknown>> = [];
const NOW = new Date('2027-03-01T10:00:00.000Z');
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'c1-token': { userId: 'c1', tenantId: 't1' }, 'c2-token': { userId: 'c2', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};
const ROW = {
  id: '3f2b8c1e-5a4d-4e6f-8a9b-0c1d2e3f4a5b', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1700000000000.' + 'a'.repeat(64), status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Asha Kumari Rao', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'en',
};

let app: INestApplication;
let certificates: InMemoryCertificateRepository;
let files: InMemoryCertificateFileRepository;
let addresses: InMemoryFileAddress;
let stages: InMemoryStageCompletionReader;

const build = async (): Promise<INestApplication> => {
  certificates = new InMemoryCertificateRepository();
  files = new InMemoryCertificateFileRepository();
  addresses = new InMemoryFileAddress();
  stages = new InMemoryStageCompletionReader();
  stages.seed('t2', 'c1', ['education']);
  stages.seed('t1', 'c2', ['education', 'assessment']);
  await certificates.insert('t1', ROW);
  await files.insertPending('t1', { id: 'f1', certificate_id: ROW.id, kind: 'pdf' });
  await files.insertPending('t1', { id: 'f2', certificate_id: ROW.id, kind: 'share_image' });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [CERTIFICATE_READ_PERMISSION, 'customer.certificate.share']);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const links = new CheckLinkService();
  const designReader = new CertificateDesignReader(new InMemoryTenantDesign());
  const view = new CertificateViewService({
    tenant: tenantContext, certificates, files, design: designReader, links, publicAddress: 'https://lms.example.com',
    notEarned: new NotEarnedBuilder(stages, new InMemoryAttemptSummary()),
  });
  const auditSink = { async record(e: Record<string, unknown>) { audit.push(e); } };
  const download = new CertificateDownloadService({ tenant: tenantContext, certificates, files, addresses, bytes: new InMemoryFileBytes(), checksum: { verify: () => undefined }, audit: auditSink, settings: { addressSeconds: 300 }, now: () => NOW });
  const share = new ShareService({ tenant: tenantContext, certificates, files, addresses, links, publicAddress: 'https://lms.example.com', audit: auditSink, settings: { addressSeconds: 300 } });
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [CertificateController],
    providers: [
      { provide: CertificateViewService, useValue: view }, { provide: CertificateDownloadService, useValue: download }, { provide: ShareService, useValue: share },
      { provide: CertificateTransformer, useValue: new CertificateTransformer() }, { provide: PdfAddressTransformer, useValue: new PdfAddressTransformer() }, { provide: ShareTransformer, useValue: new ShareTransformer() },
    ],
  }).compile();
  const a = moduleRef.createNestApplication();
  a.useGlobalFilters(new StandardErrorFilter(silent));
  a.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  a.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => NOW.getTime() }));
  await a.init();
  return a;
};

beforeEach(async () => { refusals.length = 0; audit.length = 0; app = await build(); });
afterEach(async () => app?.close());

const CURRENT = '/api/customer/v1/certificates/current';
const current = (token: string | null = 'c1-token', url = CURRENT) => {
  let r = request(app.getHttpServer()).get(url);
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
};

describe('TC-CUS07-002-C01: contract check of API-CRT-01', () => {
  it('C01 GET /api/customer/v1/certificates/current answers 200 {data:{state: ISSUED, certificate:{...}}} for a customer with a certificate', async () => {
    const res = await current();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(res.body.data.state).toBe('ISSUED');
    expect(Object.keys(res.body.data.certificate).sort()).toEqual(['certificateId', 'certificateName', 'checkLink', 'dealerName', 'holderName', 'issuedOn', 'issuer', 'language', 'logo', 'pdfState', 'programme', 'serial']);
    expect(res.body.data.certificate).toMatchObject({ certificateId: ROW.id, serial: 'SR-2027-000001', holderName: 'Asha Kumari Rao', programme: 'Safety Ready certificate', pdfState: 'PREPARING', checkLink: 'https://lms.example.com/check?serial=SR-2027-000001' });
  });
  it('C01 a customer who has not earned it gets 200 {data:{state: NOT_EARNED, missing:[{stage, state}]}} and no certificate is made', async () => {
    const res = await current('c2-token');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { state: 'NOT_EARNED', missing: [{ stage: 'Awareness', state: 'done' }, { stage: 'Education', state: 'open' }, { stage: 'Assessment', state: 'open' }] } });
    expect(await certificates.findCurrent('t1', 'c2')).toBeUndefined();
  });
  it('C01 the statuses of the contract: 401 without a session, 403 without the right', async () => {
    const statuses = [(await current(null)).status, (await current('norights-token')).status, (await current()).status];
    expect(statuses).toEqual([401, 403, 200]);
  });
  it('C01 only GET is served, the route is not on the written public-route list', async () => {
    expect((await request(app.getHttpServer()).post(CURRENT).set('Authorization', 'Bearer c1-token')).status).toBe(404);
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', CURRENT)).toBe(false);
  });
});

describe('TC-CUS07-002-S02: no valid session is refused with the standard sign-in error and a security-log entry', () => {
  it('S02 no token and an unknown token are refused 401 with the standard body', async () => {
    for (const token of [null, 'unknown-token']) {
      const res = await current(token);
      expect(res.status).toBe(401);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    }
  });
  it('S02 a signed-in caller without the right is refused 403 and one entry is written to the security log', async () => {
    const res = await current('norights-token');
    expect(res.status).toBe(403);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]?.what).toContain(`GET ${CURRENT} refused`);
    expect(refusals[0]?.actorId).toBe('c3');
  });
});

describe('TC-CUS07-002-S03: the answer holds no mobile number and is not stored by browsers', () => {
  it('S03 the answer is marked no-store, has the browser protections and holds no mobile number, signed code or attempt', async () => {
    const res = await current();
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(JSON.stringify(res.body)).not.toMatch(/mobile|phone|signed|attempt|a1"/i);
  });
});

describe('TC-CUS07-002-S06 and S01: the certificate of the session only', () => {
  it('S06 a customer of tenant t2 with the same customer id sees no certificate of tenant t1', async () => {
    const res = await current('tenant2-token');
    expect(res.status).toBe(200);
    expect(res.body.data.state).toBe('NOT_EARNED');
    expect(JSON.stringify(res.body)).not.toContain('SR-2027-000001');
  });
  it('S01 an id or customer put in the request is not read: the answer is still the certificate of the session', async () => {
    const res = await current('c2-token', `${CURRENT}?certificateId=${ROW.id}&customerId=c1`);
    expect(res.status).toBe(200);
    expect(res.body.data.state).toBe('NOT_EARNED');
  });
});
