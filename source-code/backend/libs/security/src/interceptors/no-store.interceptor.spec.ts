/**
 * @file    no-store.interceptor.spec.ts
 * @module  Security
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks that a response of a sensitive route tells browsers and proxies not to store it.
 */
import { lastValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { NoStoreInterceptor } from './no-store.interceptor.js';

const fakeResponse = () => {
  const headers: Record<string, string> = {};
  return { headers, setHeader: (k: string, v: string) => void (headers[k.toLowerCase()] = v) };
};
const contextOf = (res: ReturnType<typeof fakeResponse>) =>
  ({ switchToHttp: () => ({ getResponse: () => res }) }) as unknown as ExecutionContext;

describe('NoStoreInterceptor', () => {
  const interceptor = new NoStoreInterceptor();

  /**
   * @tc TC-PLT01-011-S02
   * @ac AC-US-PLT01-011-02
   * @owasp A02 AC-SEC-PLT-11
   * Given a response that carries sensitive data, when it is returned, then it carries no-store.
   */
  it('TC-PLT01-011-S02 sets no-store on a successful sensitive response and keeps the body', async () => {
    const res = fakeResponse();
    const body = await lastValueFrom(interceptor.intercept(contextOf(res), { handle: () => of({ ok: 1 }) } as CallHandler));
    expect(body).toEqual({ ok: 1 });
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.headers['pragma']).toBe('no-cache');
  });

  it.each([401, 403, 500])('TC-PLT01-011-S02 sets no-store also when the route fails with %i', async (status) => {
    const res = fakeResponse();
    const handler = { handle: () => throwError(() => ({ status })) } as CallHandler;
    await expect(lastValueFrom(interceptor.intercept(contextOf(res), handler))).rejects.toMatchObject({ status });
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('does nothing for a context that is not an HTTP response (no setHeader)', async () => {
    const ctx = { switchToHttp: () => ({ getResponse: () => ({}) }) } as unknown as ExecutionContext;
    await expect(lastValueFrom(interceptor.intercept(ctx, { handle: () => of(1) } as CallHandler))).resolves.toBe(1);
  });
});
