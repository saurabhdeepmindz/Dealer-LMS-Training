/**
 * @file    security-headers.interceptor.spec.ts
 * @module  Security
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-BE-02
 * @tc      TC-PLT01-003-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every response carries the project's header set (content policy, no content-type guessing, frame protection,
 * referrer policy, transport policy); the headers are set before the route runs, so an error answer has them too.
 */
import { lastValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { SecurityHeadersInterceptor } from './security-headers.interceptor.js';

function world() {
  const headers: Record<string, string> = { 'X-Powered-By': 'Express' };
  const res = {
    setHeader(n: string, v: string) { headers[n] = v; },
    removeHeader(n: string) { delete headers[n]; },
  };
  const ctx = { switchToHttp: () => ({ getResponse: () => res }) } as unknown as ExecutionContext;
  return { headers, ctx };
}
const ok: CallHandler = { handle: () => of('body') };

describe('SecurityHeadersInterceptor', () => {
  it('sets the five protections on a normal answer', async () => {
    const { headers, ctx } = world();
    await lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, ok));
    expect(headers['Content-Security-Policy']).toContain("default-src 'none'");
    expect(headers['Content-Security-Policy']).toContain("frame-ancestors 'none'");
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    expect(headers['X-Frame-Options']).toBe('DENY');
    expect(headers['Referrer-Policy']).toBe('no-referrer');
    expect(headers['Strict-Transport-Security']).toBe('max-age=63072000; includeSubDomains');
  });

  it('sets them before the route runs, so a failing route still has them', async () => {
    const { headers, ctx } = world();
    const failing: CallHandler = { handle: () => throwError(() => new Error('boom')) };
    await expect(lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, failing))).rejects.toThrow('boom');
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    expect(Object.keys(headers)).toContain('Content-Security-Policy');
  });

  it('hides the server product header', async () => {
    const { headers, ctx } = world();
    await lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, ok));
    expect(headers['X-Powered-By']).toBeUndefined();
  });

  it('overwrites a weaker value that the route set earlier', async () => {
    const { headers, ctx } = world();
    headers['X-Frame-Options'] = 'ALLOWALL';
    await lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, ok));
    expect(headers['X-Frame-Options']).toBe('DENY');
  });

  it('takes the transport policy age from the option and refuses an age below a year or a bad value', () => {
    expect(SecurityHeadersInterceptor.headers({ hstsMaxAgeSeconds: 31536000 })['Strict-Transport-Security']).toBe('max-age=31536000; includeSubDomains');
    expect(() => SecurityHeadersInterceptor.headers({ hstsMaxAgeSeconds: 60 })).toThrow();
    expect(() => SecurityHeadersInterceptor.headers({ hstsMaxAgeSeconds: Number.NaN })).toThrow();
  });

  it('passes the value of the route through unchanged', async () => {
    const { ctx } = world();
    expect(await lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, ok))).toBe('body');
  });

  it('does nothing when the response has no header functions (not an HTTP response)', async () => {
    const ctx = { switchToHttp: () => ({ getResponse: () => ({}) }) } as unknown as ExecutionContext;
    expect(await lastValueFrom(new SecurityHeadersInterceptor().intercept(ctx, ok))).toBe('body');
  });
});
