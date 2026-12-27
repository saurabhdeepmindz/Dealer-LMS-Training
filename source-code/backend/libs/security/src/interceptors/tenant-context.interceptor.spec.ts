/**
 * @file    tenant-context.interceptor.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-08
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the tenant of every request comes from the verified caller and nowhere else; the code that serves the request sees it.
 */
import { describe, expect, it } from 'vitest';
import { firstValueFrom, of, defer } from 'rxjs';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import { TenantContextInterceptor } from './tenant-context.interceptor.js';

const tenantContext = new TenantContext();
const contextOf = (request: Record<string, unknown>) =>
  ({ switchToHttp: () => ({ getRequest: () => request }) }) as unknown as ExecutionContext;
const seeing = (): CallHandler => ({ handle: () => defer(() => of({ tenant: tenantContext.current() })) });

describe('TenantContextInterceptor.intercept', () => {
  const interceptor = new TenantContextInterceptor(tenantContext);

  it('runs the handler inside the tenant and unit of the verified caller', async () => {
    const request = { caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } };
    const out = (await firstValueFrom(interceptor.intercept(contextOf(request), seeing()))) as { tenant: unknown };
    expect(out.tenant).toEqual({ tenantId: 't-1', unitId: 'unit-1' });
  });

  it('ignores a tenant or unit that the client puts in the body, query, params or headers (TC-PLT01-001-S02)', async () => {
    const request = {
      caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' },
      body: { tenantId: 't-evil', unitId: 'unit-evil' },
      query: { tenantId: 't-evil' },
      params: { tenantId: 't-evil' },
      headers: { 'x-tenant-id': 't-evil' },
    };
    const out = (await firstValueFrom(interceptor.intercept(contextOf(request), seeing()))) as { tenant: { tenantId: string } };
    expect(out.tenant.tenantId).toBe('t-1');
  });

  it('refuses with AccessDeniedException when the request has no verified caller or the caller has no tenant', () => {
    expect(() => interceptor.intercept(contextOf({}), seeing())).toThrow(AccessDeniedException);
    expect(() => interceptor.intercept(contextOf({ caller: { userId: 'u-1', tenantId: '' } }), seeing())).toThrow(AccessDeniedException);
  });

  it('does not run the handler when it refuses', () => {
    let ran = false;
    const handler: CallHandler = { handle: () => { ran = true; return of(1); } };
    expect(() => interceptor.intercept(contextOf({}), handler)).toThrow();
    expect(ran).toBe(false);
  });

  it('leaves no tenant behind after the request is done', async () => {
    await firstValueFrom(interceptor.intercept(contextOf({ caller: { userId: 'u', tenantId: 't-1' } }), seeing()));
    expect(tenantContext.current()).toBeUndefined();
  });
});
