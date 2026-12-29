/**
 * @file    consent-notice-tenant.interceptor.spec.ts
 * @module  CustomerApi
 * @story   DEF-PLT-005
 *
 * In plain words: the consent notice runs in the tenant of its signed dealer token, and in no tenant without a good one.
 */
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { EntryNotFoundException, InvalidDealerTokenException } from '@libs/identity';
import { ConsentNoticeTenantInterceptor } from './consent-notice-tenant.interceptor.js';

const context = new TenantContext();
const resolver = {
  async resolve(input: { dealerToken?: unknown }) {
    if (input.dealerToken !== 'good') throw new InvalidDealerTokenException();
    return { tenantId: 'tenant-of-token' };
  },
};
const interceptor = new ConsentNoticeTenantInterceptor(resolver);
const http = (request: unknown) => ({ switchToHttp: () => ({ getRequest: () => request }) }) as unknown as ExecutionContext;
const next: CallHandler = { handle: () => of(context.current()?.tenantId ?? 'none') };
const call = async (method: string, url: string, query: Record<string, unknown> = {}) => lastValueFrom(await interceptor.intercept(http({ method, url, query }), next));
const NOTICE = '/api/customer/v1/auth/consent-notice';

describe('DEF-PLT-005 ConsentNoticeTenantInterceptor', () => {
  it('runs the notice in the tenant of the dealer token', async () => {
    expect(await call('GET', `${NOTICE}?language=en`, { dealerToken: 'good' })).toBe('tenant-of-token');
  });
  it('answers 404 for a missing, changed or unknown token, as the welcome entry does', async () => {
    for (const query of [{}, { dealerToken: 'changed' }, { dealerToken: ['good', 'good'] }]) await expect(call('GET', NOTICE, query)).rejects.toBeInstanceOf(EntryNotFoundException);
  });
  it('leaves every other route alone', async () => {
    expect(await call('GET', '/api/customer/v1/auth/entry', { dealerToken: 'good' })).toBe('none');
    expect(await call('POST', NOTICE)).toBe('none');
  });
});
