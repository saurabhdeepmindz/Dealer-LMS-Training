/**
 * @file    certificate.controller.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-002, US-CUS07-003, US-CUS07-004
 * @subtask ST-CUS07-002-BE-01, ST-CUS07-003-BE-01, ST-CUS07-004-BE-01
 * @tc      TC-CUS07-002-C01, S01, S02, S03, S06; TC-CUS07-003-C02, J01-J03, P01-P03, S01-S08; TC-CUS07-004-C03, J01, P01, S01-S05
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
import { CERTIFICATE_PDF_RATE, CERTIFICATE_READ_PERMISSION, CERTIFICATE_SHARE_PERMISSION, CERTIFICATE_SHARE_RATE, CertificateController } from './certificate.controller.js';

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
let bytes: InMemoryFileBytes;
let designs: InMemoryTenantDesign;

const build = async (): Promise<INestApplication> => {
  certificates = new InMemoryCertificateRepository();
  files = new InMemoryCertificateFileRepository();
  addresses = new InMemoryFileAddress();
  stages = new InMemoryStageCompletionReader();
  bytes = new InMemoryFileBytes();
  designs = new InMemoryTenantDesign();
  stages.seed('t2', 'c1', ['education']);
  stages.seed('t1', 'c2', ['education', 'assessment']);
  await certificates.insert('t1', ROW);
  await files.insertPending('t1', { id: 'f1', certificate_id: ROW.id, kind: 'pdf' });
  await files.insertPending('t1', { id: 'f2', certificate_id: ROW.id, kind: 'share_image' });
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [CERTIFICATE_READ_PERMISSION, CERTIFICATE_SHARE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const links = new CheckLinkService();
  const designReader = new CertificateDesignReader(designs);
  const view = new CertificateViewService({
    tenant: tenantContext, certificates, files, design: designReader, links, publicAddress: 'https://lms.example.com',
    notEarned: new NotEarnedBuilder(stages, new InMemoryAttemptSummary()),
  });
  const auditSink = { async record(e: Record<string, unknown>) { audit.push(e); } };
  const download = new CertificateDownloadService({ tenant: tenantContext, certificates, files, addresses, bytes, checksum: { verify: () => undefined }, audit: auditSink, settings: { addressSeconds: 300 }, now: () => NOW });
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
  it('C01 GET /api/customer/v1/certificates/current answers 200 {data:{state: ISSUED, certificate:{...}}} for a customer with a certificate (TC-CUS07-002-P01, P02, P03, P07, P09)', async () => {
    const res = await current();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(res.body.data.state).toBe('ISSUED');
    expect(Object.keys(res.body.data.certificate).sort()).toEqual(['certificateId', 'certificateName', 'checkLink', 'dealerName', 'holderName', 'issuedOn', 'issuer', 'language', 'logo', 'pdfState', 'programme', 'serial']);
    expect(res.body.data.certificate).toMatchObject({ certificateId: ROW.id, serial: 'SR-2027-000001', holderName: 'Asha Kumari Rao', programme: 'Safety Ready certificate', pdfState: 'PREPARING', checkLink: 'https://lms.example.com/check?serial=SR-2027-000001' });
  });
  it('C01 a customer who has not earned it gets 200 {data:{state: NOT_EARNED, missing:[{stage, state}]}} and no certificate is made (TC-CUS07-002-P04, P05, P06)', async () => {
    const res = await current('c2-token');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { state: 'NOT_EARNED', missing: [{ stage: 'Awareness', state: 'done' }, { stage: 'Education', state: 'open' }, { stage: 'Assessment', state: 'open' }] } });
    expect(await certificates.findCurrent('t1', 'c2')).toBeUndefined();
  });
  it('C01 a change of the tenant name shows at once and the serial stays as issued (TC-CUS07-002-P08)', async () => {
    designs.seed('t1', { certificateName: 'Road Safety Pass' });
    const res = await current();
    expect(res.body.data.certificate).toMatchObject({ certificateName: 'Road Safety Pass', programme: 'Road Safety Pass', serial: 'SR-2027-000001' });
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

const PDF = (id: string = ROW.id) => `/api/customer/v1/certificates/${id}/pdf`;
const pdf = (token: string | null = 'c1-token', id: string = ROW.id) => {
  let r = request(app.getHttpServer()).get(PDF(id));
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
};
const makeReady = async () => {
  await files.markReady('t1', ROW.id, 'pdf', { fileRef: 'ref-1', checksum: 'x'.repeat(64) });
  bytes.put('ref-1', Buffer.from('%PDF-1.4'));
};
const OTHER_ID = '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d';

describe('TC-CUS07-003-C02: contract check of API-CRT-02', () => {
  it('C02 GET /api/customer/v1/certificates/{certificateId}/pdf answers 200 {data:{state: READY, address, expiresInSeconds}} when the file is ready (J01, P01)', async () => {
    await makeReady();
    const res = await pdf();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { state: 'READY', address: 'https://files.example.com/ref-1?for=c1&seconds=300', expiresInSeconds: 300 } });
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });
  it('C02 it answers 200 {data:{state: PREPARING}} while the file is being made and the certificate stays viewable (J02, P02)', async () => {
    const res = await pdf();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { state: 'PREPARING' } });
    expect((await current()).body.data.state).toBe('ISSUED');
    expect(addresses.calls).toHaveLength(0);
  });
  it('C02 a file that failed answers 503 with the standard body and the certificate is unchanged (J03, P03)', async () => {
    await files.markFailed('t1', ROW.id, 'pdf', 3);
    const res = await pdf();
    expect(res.status).toBe(503);
    expect(res.body.code).toBe('CERTIFICATE_FILE_UNAVAILABLE');
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect((await current()).body.data.state).toBe('ISSUED');
  });
  it('C02 the statuses of the contract: 200, 401, 403, 404 (another customer or unknown id), 422 (an id that is not a UUID)', async () => {
    const statuses = [(await pdf()).status, (await pdf(null)).status, (await pdf('norights-token')).status, (await pdf('c2-token')).status, (await pdf('c1-token', OTHER_ID)).status, (await pdf('c1-token', 'not-a-uuid')).status];
    expect(statuses).toEqual([200, 401, 403, 404, 404, 422]);
  });
  it('C02 the limit is 30 calls a minute and the route is not on the written public-route list', () => {
    expect(CERTIFICATE_PDF_RATE).toEqual({ name: 'customer-certificate-pdf', limit: 30, windowSeconds: 60 });
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', PDF())).toBe(false);
  });
});

describe('TC-CUS07-003-S01 to S08: the PDF address is only for the owner', () => {
  it('S01, S02 another customer or a made-up id of the same tenant gives the standard 404 with no detail and no address', async () => {
    await makeReady();
    for (const res of [await pdf('c2-token'), await pdf('c1-token', OTHER_ID)]) {
      expect(res.status).toBe(404);
      expect(res.body.code).toBe('NOT_FOUND');
      expect(JSON.stringify(res.body)).not.toMatch(/SR-2027|Asha|certificate/i);
    }
    expect(addresses.calls).toHaveLength(0);
  });
  it('S08 a customer of tenant t2 asking for the id of a tenant t1 certificate gets the standard 404', async () => {
    await makeReady();
    expect((await pdf('tenant2-token')).status).toBe(404);
  });
  it('S03 the address is made for this customer only and for 5 minutes', async () => {
    await makeReady();
    await pdf();
    expect(addresses.calls).toEqual([{ fileRef: 'ref-1', customerId: 'c1', seconds: 300 }]);
  });
  it('S05 a second tap makes nothing new: no second file and no job', async () => {
    const a = await pdf();
    const b = await pdf();
    expect([a.body, b.body]).toEqual([{ data: { state: 'PREPARING' } }, { data: { state: 'PREPARING' } }]);
    expect((await files.find('t1', ROW.id, 'pdf'))?.state).toBe('pending');
  });
  it('S06, S07 a download writes an audit entry with who, what and result and no mobile number; a refused one writes none', async () => {
    await pdf('c2-token');
    expect(audit).toHaveLength(0);
    await makeReady();
    await pdf();
    expect(audit).toEqual([{ kind: 'action', what: 'certificate.download', result: 'applied', actorId: 'c1', tenantId: 't1' }]);
  });
  it('S04 a stored file whose content changed is refused by its checksum and no address is given', async () => {
    await makeReady();
    const hostile = new CertificateDownloadService({ tenant: { requireTenant: () => 't1' }, certificates, files, addresses, bytes, checksum: { verify: () => { throw new Error('checksum'); } }, audit: { async record() { /* none */ } }, settings: { addressSeconds: 300 }, now: () => NOW });
    await expect(hostile.addressFor({ customerId: 'c1', certificateId: ROW.id })).rejects.toThrow(/could not be read/);
    expect(addresses.calls).toHaveLength(0);
  });
  it('S01 (no session) no token is refused 401 with the standard body', async () => {
    const res = await pdf(null);
    expect(res.status).toBe(401);
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
  });
});

const SHARE = (id: string = ROW.id) => `/api/customer/v1/certificates/${id}/share`;
let keyNo = 0;
const share = (token: string | null = 'c1-token', id: string = ROW.id, key: string | null = `share-key-${String(++keyNo).padStart(8, '0')}`) => {
  let r = request(app.getHttpServer()).post(SHARE(id));
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  if (key) r = r.set('Idempotency-Key', key);
  return r.send({});
};
const LINK = 'https://lms.example.com/check?serial=SR-2027-000001';

describe('TC-CUS07-004-C03: contract check of API-CRT-03', () => {
  it('C03 POST /api/customer/v1/certificates/{certificateId}/share answers 200 {data:{text, pictureAddress, checkLink}} (J01)', async () => {
    await files.markReady('t1', ROW.id, 'share_image', { fileRef: 'img-1', checksum: 'x'.repeat(64) });
    const res = await share();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { text: `Asha K. earned the Safety Ready certificate (SR-2027-000001). Check it here: ${LINK}`.replace('Asha K.', 'Asha R.'), pictureAddress: 'https://files.example.com/img-1?for=c1&seconds=300', checkLink: LINK } });
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });
  it('C03 while the picture is being made the answer has the text and the link and no picture address (P01)', async () => {
    const res = await share();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body.data).sort()).toEqual(['checkLink', 'text']);
  });
  it('C03 the statuses of the contract: 200, 400 (a bad Idempotency-Key), 422 (no Idempotency-Key, or an id that is not a UUID), 401, 403, 404, 422', async () => {
    const statuses = [(await share()).status, (await share('c1-token', ROW.id, 'short')).status, (await share('c1-token', ROW.id, null)).status, (await share(null)).status, (await share('norights-token')).status, (await share('c2-token')).status, (await share('c1-token', 'not-a-uuid')).status];
    expect(statuses).toEqual([200, 400, 422, 401, 403, 404, 422]);
  });
  it('C03 the limit is 30 calls a minute and the route is not on the written public-route list', () => {
    expect(CERTIFICATE_SHARE_RATE).toEqual({ name: 'customer-certificate-share', limit: 30, windowSeconds: 60 });
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', SHARE())).toBe(false);
  });
});

describe('TC-CUS07-004-S01 to S05: share is only for the owner and shows little', () => {
  it('S01, S05 another customer, a made-up id or another tenant gives the standard 404 with nothing of the certificate', async () => {
    for (const res of [await share('c2-token'), await share('c1-token', OTHER_ID), await share('tenant2-token')]) {
      expect(res.status).toBe(404);
      expect(res.body.code).toBe('NOT_FOUND');
      expect(JSON.stringify(res.body)).not.toMatch(/SR-2027|Asha/);
    }
  });
  it('S02 the text, picture and link hold only first name and last initial, serial, certificate name and link: no mobile number, dealer, full name or session value', async () => {
    await files.markReady('t1', ROW.id, 'share_image', { fileRef: 'img-1', checksum: 'x'.repeat(64) });
    const body = JSON.stringify((await share()).body);
    expect(body).not.toMatch(/North Motors|Kumari|Asha Kumari Rao|mobile|phone|token|session/i);
    expect(body).toContain('Asha R.');
  });
  it('S03 (TC-CUS07-004-S03) the same Idempotency-Key sent twice gives the same answer and writes one audit entry', async () => {
    const key = 'share-same-key-0001';
    const a = await share('c1-token', ROW.id, key);
    const b = await share('c1-token', ROW.id, key);
    expect(b.body).toEqual(a.body);
    expect(b.headers['idempotent-replay']).toBe('true');
    expect(audit.filter((e) => e.what === 'certificate.share')).toHaveLength(1);
  });
  it('S04 (TC-CUS07-004-S04) more than 30 share calls in a minute are refused with the standard too-many-requests error', async () => {
    const codes: number[] = [];
    for (let i = 0; i < 31; i++) codes.push((await share()).status);
    expect(codes.slice(0, 30).every((c) => c === 200)).toBe(true);
    expect(codes[30]).toBe(429);
  });
});
