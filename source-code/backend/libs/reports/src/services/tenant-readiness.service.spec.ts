/**
 * @file    tenant-readiness.service.spec.ts
 * @module  Reports
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-02
 * @ac      AC-US-PLT02-003-01, AC-US-PLT02-003-02, AC-US-PLT02-003-03, AC-US-PLT02-003-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the readiness check reads the facts of one tenant (and only that tenant), marks each item of the minimum set as
 * present or missing, says whether the tenant is ready by configuration and content only, never changes anything, and refuses to open
 * a tenant that is not ready.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { TenantNotReadyException } from '../errors/tenant-not-ready.exception.js';
import { MinimumSetPolicy } from '../policies/minimum-set.policy.js';
import { InMemoryTenantMinimumSetReader } from '../ports/tenant-minimum-set-reader.fakes.js';
import { TenantReadiness } from './tenant-readiness.service.js';

const ready = { languages: 2, branding: true, publishedLessons: 1, dealers: 1, tenantAdministrators: 1 };
function make() {
  const reader = new InMemoryTenantMinimumSetReader();
  return { reader, service: new TenantReadiness(reader, new MinimumSetPolicy()) };
}

describe('TenantReadiness.check', () => {
  it('says ready, with every item present, for a tenant that has its settings and content', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    const report = await service.check('t1');
    expect(report.ready).toBe(true);
    expect(report.missing).toEqual([]);
    expect(report.items).toEqual([
      { item: 'languages', present: true }, { item: 'branding', present: true }, { item: 'published-lesson', present: true }, { item: 'dealer', present: true }, { item: 'tenant-administrator', present: true },
    ]);
  });

  it('names what is missing for a tenant just created, and is not ready', async () => {
    const { reader, service } = make();
    reader.seed('t-new');
    const report = await service.check('t-new');
    expect(report.ready).toBe(false);
    expect(report.missing).toEqual(['languages', 'branding', 'published-lesson', 'dealer', 'tenant-administrator']);
  });

  it('is ready exactly when all five are present: each single missing item makes it not ready', async () => {
    const { reader, service } = make();
    const gaps: Record<string, object> = { languages: { languages: 0 }, branding: { branding: false }, 'published-lesson': { publishedLessons: 0 }, dealer: { dealers: 0 }, 'tenant-administrator': { tenantAdministrators: 0 } };
    for (const [item, gap] of Object.entries(gaps)) {
      reader.seed(`t-${item}`, { ...ready, ...gap });
      const report = await service.check(`t-${item}`);
      expect(report.ready).toBe(false);
      expect(report.missing).toEqual([item]);
    }
  });

  it('asks for configuration and content only: no item is about an image, a service or code', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    const names = (await service.check('t1')).items.map((i) => i.item).join(' ');
    expect(names).not.toMatch(/image|service|code|build|deploy/);
  });

  it('shares the platform with separate data (tenant filter) unless the tenant has its own environment', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    reader.seed('t2', { ...ready, environment: 'own' });
    expect(await service.check('t1')).toMatchObject({ environment: 'shared', isolation: 'tenant-filter' });
    expect(await service.check('t2')).toMatchObject({ environment: 'own', isolation: 'own-environment' });
  });

  it('reads only the facts of the tenant it is asked for, and shows nothing of another tenant', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    reader.seed('t2', { ...ready, branding: false, languages: 0 });
    const report = await service.check('t1');
    expect(reader.reads).toEqual(['t1']);
    expect(report.tenantId).toBe('t1');
    expect(report.ready).toBe(true);
  });

  it('shows the number of running services, the same before and after another tenant is created by configuration', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    const before = (await service.check('t1')).runningServices;
    reader.seed('t2', ready);
    const after = (await service.check('t1')).runningServices;
    expect(after).toBe(before);
    expect((await service.check('t2')).runningServices).toBe(before);
  });

  it('changes nothing: the same answer twice, and the reader has no way to write', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    expect(await service.check('t1')).toEqual(await service.check('t1'));
    expect(Object.keys(Object.getPrototypeOf(reader)).concat(Object.getOwnPropertyNames(Object.getPrototypeOf(reader)))).not.toContain('write');
  });

  it('answers 404 (the same standard error) for a tenant that does not exist, and for an empty id', async () => {
    const { service } = make();
    for (const id of ['nobody', '', '  ']) {
      const err = (await service.check(id).catch((e: unknown) => e)) as BaseException;
      expect(err).toBeInstanceOf(BaseException);
      expect(err.status).toBe(404);
      expect(err.code).toBe('TENANT_NOT_FOUND');
    }
  });

  it('lets a failure of the reader through (the route answers an error, not "ready")', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    reader.failNext();
    await expect(service.check('t1')).rejects.toThrow(/failed/);
  });
});

describe('TenantReadiness.assertCanOpen', () => {
  it('passes for a ready tenant', async () => {
    const { reader, service } = make();
    reader.seed('t1', ready);
    await expect(service.assertCanOpen('t1')).resolves.toBeUndefined();
  });

  it('throws TenantNotReadyException with the missing items for a tenant that is not ready', async () => {
    const { reader, service } = make();
    reader.seed('t1', { ...ready, dealers: 0, branding: false });
    const err = (await service.assertCanOpen('t1').catch((e: unknown) => e)) as TenantNotReadyException;
    expect(err).toBeInstanceOf(TenantNotReadyException);
    expect(err.status).toBe(409);
    expect(err.missing).toEqual(['branding', 'dealer']);
  });
});
