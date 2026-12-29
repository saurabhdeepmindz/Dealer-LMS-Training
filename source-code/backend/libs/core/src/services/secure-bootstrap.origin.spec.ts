/**
 * @file    secure-bootstrap.origin.spec.ts
 * @module  Core
 * @story   DEF-PLT-010
 *
 * In plain words: a state-changing request that carries a sign-in cookie must come from an allowed origin.
 */
import { describe, expect, it } from 'vitest';
import { SecureBootstrap } from './secure-bootstrap.service.js';

const run = (method: string, headers: Record<string, string>, allowedOrigins: readonly string[] | undefined = ['https://learn.example.com']) => {
  let gate: ((req: unknown, res: unknown, next: () => void) => void) | undefined;
  const app = { use: (h: typeof gate) => void (gate = h), useGlobalGuards: () => undefined, useGlobalInterceptors: () => undefined, useGlobalPipes: () => undefined, useGlobalFilters: () => undefined };
  new SecureBootstrap().apply(app as never, { appEnv: 'local', publicBaseUrl: 'https://learn.example.com', maxBodyBytes: 1000, docsEnabled: false, trustForwardedProto: false, allowedOrigins, pieces: { standardErrorFilter: {} } });
  let status = 0;
  let passed = false;
  gate!({ method, headers, url: '/x' }, { status: (s: number) => ((status = s), { json: () => undefined }) }, () => void (passed = true));
  return passed ? 'passed' : status;
};
const signedIn = { cookie: 'access_token=abc' };

describe('DEF-PLT-010 cookie sign-in and the origin of a request', () => {
  it('passes an allowed origin', () => {
    expect(run('POST', { ...signedIn, origin: 'https://learn.example.com' })).toBe('passed');
  });
  it.each(['https://other.learn.example.com', 'https://evil.example.com', 'https://example.com', 'http://learn.example.com', 'https://learn.example.com:8443', 'https://learn.example.com.evil.net', 'null', ''])('refuses the origin "%s"', (origin) => {
    for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) expect(run(method, { ...signedIn, origin })).toBe(403);
  });
  it('refuses a request with no origin, the refresh cookie alone, and a cookie beside a header', () => {
    expect(run('POST', signedIn)).toBe(403);
    expect(run('POST', { cookie: 'refresh_token=abc' })).toBe(403);
    expect(run('POST', { ...signedIn, authorization: 'Bearer x', origin: 'https://evil.example.com' })).toBe(403);
  });
  it('refuses every cookie request when no origin is allowed (fail closed)', () => {
    expect(run('POST', { ...signedIn, origin: 'https://learn.example.com' }, [])).toBe(403);
  });
  it('leaves reading requests and requests without a sign-in cookie alone', () => {
    expect(run('GET', signedIn)).toBe('passed');
    expect(run('POST', {})).toBe('passed');
    expect(run('POST', { cookie: 'language=hi', origin: 'https://evil.example.com' })).toBe('passed');
  });
});
