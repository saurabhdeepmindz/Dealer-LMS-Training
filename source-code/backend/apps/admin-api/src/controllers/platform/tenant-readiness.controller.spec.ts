/**
 * @file    tenant-readiness.controller.spec.ts
 * @module  AdminApi
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of the story "Platform administrator puts a new tenant into service by configuration and content
 * only": the unit cases J01 to J04 (the readiness check on the stand-in reader), the route cases P01 to P04 (the route answers over
 * HTTP with the standard error for each refusal) and the contract check C02 of the facts reader. A tenant is put into service by
 * configuration and content only: no image, no new service, no code change.
 */
import 'reflect-metadata';
import { Controller, Get } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { StandardErrorFilter } from '@libs/core';
import { InMemoryTenantMinimumSetReader, MinimumSetPolicy, TenantReadiness, isTenantFacts } from '@libs/reports';
import { RequirePermission } from '@libs/security';
import { TenantReadinessController } from './tenant-readiness.controller.js';

const content = { languages: 2, branding: true, publishedLessons: 1, dealers: 1, tenantAdministrators: 1 };
const reader = new InMemoryTenantMinimumSetReader();
let app: INestApplication;

beforeAll(async () => {
  const service = new TenantReadiness(reader, new MinimumSetPolicy());
  const moduleRef = await Test.createTestingModule({ controllers: [TenantReadinessController], providers: [{ provide: TenantReadiness, useValue: service }] }).compile();
  app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter({ error: () => undefined, warn: () => undefined, info: () => undefined } as never));
  await app.init();
});
afterAll(async () => app?.close());

const ask = (tenantId: string) => request(app.getHttpServer()).get('/platform/tenant-readiness').query({ tenantId });
const service = () => new TenantReadiness(reader, new MinimumSetPolicy());

describe('TC-PLT02-003-J01 / P01: a later tenant shares the platform with separate data unless it has its own environment', () => {
  it('J01 a tenant created by configuration is on the shared platform with the tenant filter; its own environment only when it is decided', async () => {
    reader.seed('t-shared');
    reader.seed('t-own', { environment: 'own' });
    expect(await service().check('t-shared')).toMatchObject({ environment: 'shared', isolation: 'tenant-filter' });
    expect(await service().check('t-own')).toMatchObject({ environment: 'own', isolation: 'own-environment' });
  });

  it('P01 the route answers 200 with the environment and the isolation of the tenant', async () => {
    const res = await ask('t-shared');
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ tenantId: 't-shared', environment: 'shared', isolation: 'tenant-filter' });
    expect((await ask('t-own')).body).toMatchObject({ environment: 'own', isolation: 'own-environment' });
  });
});

describe('TC-PLT02-003-J02 / P02: the tenant is ready by configuration and content only', () => {
  it('J02 a tenant with its settings and content is ready; one without is not, and the list names only configuration and content items', async () => {
    reader.seed('t-ready', content);
    reader.seed('t-fresh');
    const ready = await service().check('t-ready');
    expect(ready.ready).toBe(true);
    expect(ready.items.map((i) => i.item)).toEqual(['languages', 'branding', 'published-lesson', 'dealer', 'tenant-administrator']);
    expect((await service().check('t-fresh')).missing).toHaveLength(5);
  });

  it('P02 the route says ready for a complete tenant and names what is missing for an incomplete one', async () => {
    reader.seed('t-half', { ...content, dealers: 0 });
    expect((await ask('t-ready')).body).toMatchObject({ ready: true, missing: [] });
    expect((await ask('t-half')).body).toMatchObject({ ready: false, missing: ['dealer'] });
  });
});

describe('TC-PLT02-003-J03 / P03: the new tenant has its own look and sees nothing of another tenant', () => {
  it('J03 the check reads the facts of the one tenant asked for, not of another', async () => {
    const other = new InMemoryTenantMinimumSetReader();
    other.seed('t-a', content);
    other.seed('t-b', { ...content, branding: false });
    const svc = new TenantReadiness(other, new MinimumSetPolicy());
    expect((await svc.check('t-a')).missing).toEqual([]);
    expect((await svc.check('t-b')).missing).toEqual(['branding']);
    expect(other.reads).toEqual(['t-a', 't-b']);
  });

  it('P03 the route never gives the facts of another tenant; an unknown tenant is the standard 404, a badly formed id the standard 422', async () => {
    const res = await ask('t-ready');
    expect(res.body.tenantId).toBe('t-ready');
    expect(JSON.stringify(res.body)).not.toMatch(/t-half|t-own|t-fresh/);
    const missing = await ask('t-nobody');
    expect(missing.status).toBe(404);
    expect(missing.body).toMatchObject({ code: 'TENANT_NOT_FOUND', fields: [] });
    const bad = await ask("t1' OR '1'='1");
    expect(bad.status).toBe(422);
    expect(bad.body.code).toBe('VALIDATION_FAILED');
    expect((await request(app.getHttpServer()).get('/platform/tenant-readiness')).status).toBe(422);
  });
});

describe('TC-PLT02-003-J04 / P04: creating a tenant by configuration starts no service', () => {
  it('J04 the number of running services is the same before and after a tenant is created by configuration', async () => {
    reader.seed('t-before', content);
    const before = (await service().check('t-before')).runningServices;
    reader.seed('t-created-by-config', content);
    reader.seed('t-created-too');
    expect((await service().check('t-before')).runningServices).toBe(before);
    expect((await service().check('t-created-by-config')).runningServices).toBe(before);
  });

  it('P04 the route reports the same number of running services before and after', async () => {
    const before = (await ask('t-before')).body.runningServices;
    reader.seed('t-another', content);
    expect((await ask('t-before')).body.runningServices).toBe(before);
    expect((await ask('t-another')).body.runningServices).toBe(before);
  });
});

describe('TC-PLT02-003-C02: contract check of TBD-PLT02-02 (the facts reader)', () => {
  it('the stand-in answers with the shape the port names, and null for an unknown tenant', async () => {
    reader.seed('t-contract', content);
    expect(isTenantFacts(await reader.read('t-contract'))).toBe(true);
    expect(await reader.read('t-unknown')).toBeNull();
  });
});

describe('the route is guarded', () => {
  it('declares the permission platform.operate, so the route inventory finds it guarded, and sits under platform/', () => {
    expect(RequirePermission.forRoute(TenantReadinessController.prototype.get, TenantReadinessController)).toBe('platform.operate');
    expect(Reflect.getMetadata('path', TenantReadinessController)).toBe('platform/tenant-readiness');
    expect(Reflect.getMetadata('path', TenantReadinessController.prototype.get)).toBe('/');
  });

  it('is not a copy of an unguarded controller (guard check on a sample)', () => {
    @Controller('sample')
    class Sample {
      @Get() open() {}
    }
    expect(RequirePermission.forRoute(Sample.prototype.open, Sample)).toBeUndefined();
  });
});
