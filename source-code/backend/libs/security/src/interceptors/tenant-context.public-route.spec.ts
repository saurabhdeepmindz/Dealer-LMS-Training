/**
 * @file    tenant-context.public-route.spec.ts
 * @module  Security
 * @story   DEF-PLT-005
 *
 * In plain words: a written public route passes with no tenant context; every other request without a caller is still refused.
 */
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { TenantContextInterceptor } from './tenant-context.interceptor.js';

const context = new TenantContext();
const publicRoutes = { isPublic: (method: string, path: string) => method === 'GET' && path === '/open' };
const http = (request: unknown) => ({ switchToHttp: () => ({ getRequest: () => request }) }) as unknown as ExecutionContext;
const handler: CallHandler = { handle: () => of(context.current() ?? 'none') };
const interceptor = new TenantContextInterceptor(context, publicRoutes);

describe('DEF-PLT-005 TenantContextInterceptor and public routes', () => {
  it('lets a public route through with no context, the query string apart', async () => {
    expect(await lastValueFrom(interceptor.intercept(http({ method: 'GET', url: '/open?dealerToken=x' }), handler))).toBe('none');
  });
  it('still refuses every other request without a verified caller', () => {
    for (const request of [{ method: 'POST', url: '/open' }, { method: 'GET', url: '/open/more' }, {}]) expect(() => interceptor.intercept(http(request), handler)).toThrow();
  });
});
