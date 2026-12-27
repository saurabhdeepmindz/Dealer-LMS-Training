/**
 * @file    tenant-context.spec.ts
 * @module  Database
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-09
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the tenant of a request is held for that request only, read from one place, and never from a body or URL.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { TenantContext } from './tenant-context.js';

const ctx = new TenantContext();

describe('TenantContext', () => {
  it('holds the tenant and unit for the code run inside run()', () => {
    const seen = ctx.run({ tenantId: 't-1', unitId: 'u-1' }, () => ({ now: ctx.current(), tenant: ctx.requireTenant() }));
    expect(seen.now).toEqual({ tenantId: 't-1', unitId: 'u-1' });
    expect(seen.tenant).toBe('t-1');
  });

  it('has no tenant outside run(): current() is undefined and requireTenant() refuses', () => {
    expect(ctx.current()).toBeUndefined();
    expect(() => ctx.requireTenant()).toThrow(BaseException);
  });

  it('refuses with a standard 403 that does not say what was missing', () => {
    try {
      ctx.requireTenant();
      expect.unreachable();
    } catch (e) {
      const err = e as BaseException;
      expect(err.status).toBe(403);
      expect(JSON.stringify(err.toBody('r'))).not.toMatch(/tenant/i);
    }
  });

  it('keeps two parallel requests apart (no leak across await)', async () => {
    const work = (id: string, wait: number) =>
      ctx.run({ tenantId: id }, async () => {
        await new Promise((r) => setTimeout(r, wait));
        return ctx.requireTenant();
      });
    const [a, b] = await Promise.all([work('t-a', 20), work('t-b', 1)]);
    expect([a, b]).toEqual(['t-a', 't-b']);
  });

  it('nested run() uses the inner tenant and gives the outer one back afterwards', () => {
    ctx.run({ tenantId: 'outer' }, () => {
      ctx.run({ tenantId: 'inner' }, () => expect(ctx.requireTenant()).toBe('inner'));
      expect(ctx.requireTenant()).toBe('outer');
    });
  });

  it('refuses to start a scope without a tenant text', () => {
    expect(() => ctx.run({ tenantId: '' }, () => 1)).toThrow(BaseException);
    expect(() => ctx.run(undefined as never, () => 1)).toThrow(BaseException);
  });

  it('hands out a copy: changing the returned scope does not change the context', () => {
    ctx.run({ tenantId: 't-1' }, () => {
      const scope = ctx.current() as { tenantId: string };
      (scope as { tenantId: string }).tenantId = 'evil';
      expect(ctx.requireTenant()).toBe('t-1');
    });
  });
});
