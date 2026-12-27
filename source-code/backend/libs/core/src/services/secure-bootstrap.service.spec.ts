/**
 * @file    secure-bootstrap.service.spec.ts
 * @module  Core
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-05
 * @tc      TC-PLT01-014-S01, TC-PLT01-014-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the start-up of an app refuses or redirects plain HTTP, sets body limits, registers the global
 * pieces in the fixed order and keeps the documentation switched off in production.
 */
import { describe, expect, it } from 'vitest';
import { SecureBootstrap } from './secure-bootstrap.service.js';
import type { BootstrapApp, BootstrapOptions } from './secure-bootstrap.service.js';

type Handler = (req: any, res: any, next: () => void) => void;

class FakeApp implements BootstrapApp {
  readonly calls: string[] = [];
  readonly middleware: Handler[] = [];
  readonly bodyParsers: Array<{ type: string; limit: number }> = [];
  guards: unknown[] = [];
  interceptors: unknown[] = [];
  pipes: unknown[] = [];
  filters: unknown[] = [];
  use(handler: Handler): void { this.middleware.push(handler); this.calls.push('use'); }
  useBodyParser(type: string, options: { limit: number }): void { this.bodyParsers.push({ type, limit: options.limit }); }
  useGlobalGuards(...g: unknown[]): void { this.guards.push(...g); this.calls.push('guards'); }
  useGlobalInterceptors(...i: unknown[]): void { this.interceptors.push(...i); this.calls.push('interceptors'); }
  useGlobalPipes(...p: unknown[]): void { this.pipes.push(...p); this.calls.push('pipes'); }
  useGlobalFilters(...f: unknown[]): void { this.filters.push(...f); this.calls.push('filters'); }
}
class FakeRes {
  statusCode = 200;
  body: unknown;
  redirected?: { code: number; url: string };
  headers: Record<string, string> = {};
  status(code: number): this { this.statusCode = code; return this; }
  json(body: unknown): this { this.body = body; return this; }
  setHeader(name: string, value: string): void { this.headers[name] = value; }
  redirect(code: number, url: string): void { this.redirected = { code, url }; }
}
const piece = (name: string): { name: string } => ({ name });
const options = (over: Partial<BootstrapOptions> = {}): BootstrapOptions => ({
  appEnv: 'production',
  publicBaseUrl: 'https://lms.example.test',
  maxBodyBytes: 1000,
  docsEnabled: false,
  trustForwardedProto: true,
  pieces: { standardErrorFilter: piece('filter') },
  ...over,
});
const run = (app: FakeApp, req: Record<string, unknown>): { res: FakeRes; passed: boolean } => {
  const res = new FakeRes();
  let passed = false;
  app.middleware[0](req, res, () => { passed = true; });
  return { res, passed };
};

describe('SecureBootstrap.apply', () => {
  const bootstrap = new SecureBootstrap();

  /**
   * @tc TC-PLT01-014-S01
   * @ac AC-US-PLT01-014-01
   * @owasp A02 AC-SEC-PLT-06
   * Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused.
   */
  it('TC-PLT01-014-S01 redirects a plain GET to the configured https address (never to the Host header)', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options());
    const { res, passed } = run(app, { method: 'GET', url: '/a/b?x=1', headers: { host: 'evil.example', 'x-forwarded-proto': 'http' } });
    expect(passed).toBe(false);
    expect(res.redirected).toEqual({ code: 308, url: 'https://lms.example.test/a/b?x=1' });
  });

  it.each(['POST', 'PUT', 'DELETE', 'PATCH'])('TC-PLT01-014-S01 refuses a plain %s with the standard body and does not run the route', (method) => {
    const app = new FakeApp();
    bootstrap.apply(app, options());
    const { res, passed } = run(app, { method, url: '/x', headers: { 'x-forwarded-proto': 'http' } });
    expect(passed).toBe(false);
    expect(res.statusCode).toBe(426);
    expect(res.body).toMatchObject({ code: 'HTTPS_REQUIRED', fields: [] });
    expect(JSON.stringify(res.body)).not.toMatch(/stack|at |\/x/);
  });

  it('TC-PLT01-014-S01 lets a secure request through', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options());
    expect(run(app, { method: 'POST', url: '/x', headers: { 'x-forwarded-proto': 'https' } }).passed).toBe(true);
    expect(run(app, { method: 'POST', url: '/x', secure: true, headers: {} }).passed).toBe(true);
  });

  it('TC-PLT01-014-S01 ignores a forwarded-protocol header unless the environment trusts the load balancer', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options({ trustForwardedProto: false }));
    const { passed } = run(app, { method: 'POST', url: '/x', secure: false, headers: { 'x-forwarded-proto': 'https' } });
    expect(passed).toBe(false);
  });

  it('TC-PLT01-014-S01 allows plain HTTP only on a developer machine', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options({ appEnv: 'local' }));
    expect(run(app, { method: 'GET', url: '/', headers: {} }).passed).toBe(true);
  });

  it('sets the body limit for the parsers and refuses a body that announces more', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options());
    expect(app.bodyParsers).toEqual([{ type: 'json', limit: 1000 }, { type: 'urlencoded', limit: 1000 }]);
    const big = run(app, { method: 'POST', url: '/x', secure: true, headers: { 'content-length': '1001' } });
    expect(big.passed).toBe(false);
    expect(big.res.statusCode).toBe(413);
    expect(big.res.body).toMatchObject({ code: 'PAYLOAD_TOO_LARGE' });
    expect(run(app, { method: 'POST', url: '/x', secure: true, headers: { 'content-length': '1000' } }).passed).toBe(true);
  });

  it('refuses a body size that is not a positive whole number', () => {
    for (const bad of [0, -1, 1.5, Number.NaN]) {
      expect(() => bootstrap.apply(new FakeApp(), options({ maxBodyBytes: bad }))).toThrow();
    }
  });

  it('registers the global pieces in the fixed order, whatever order they are given in', () => {
    const app = new FakeApp();
    bootstrap.apply(app, options({
      pieces: {
        idempotencyInterceptor: piece('idem'), standardErrorFilter: piece('filter'), routeGuard: piece('route'),
        securityHeadersInterceptor: piece('headers'), sessionGuard: piece('session'), rateLimitGuard: piece('rate'),
        strictValidationPipe: piece('pipe'),
      },
    }));
    expect(app.guards).toEqual([piece('rate'), piece('session'), piece('route')]);
    expect(app.interceptors).toEqual([piece('headers'), piece('idem')]);
    expect(app.pipes).toEqual([piece('pipe')]);
    expect(app.filters).toEqual([piece('filter')]);
  });

  it('starts with only the pieces that exist, and refuses to start without the error filter', () => {
    const app = new FakeApp();
    const summary = bootstrap.apply(app, options());
    expect(summary.registered).toEqual(['standardErrorFilter']);
    expect(() => bootstrap.apply(new FakeApp(), options({ pieces: {} as never }))).toThrow(/standardErrorFilter/);
  });

  /**
   * @tc TC-PLT01-014-S03
   * @ac AC-US-PLT01-014-03
   * @owasp A05 AC-SEC-PLT-29
   * Given the production configuration, when it is inspected, then there are no debug or documentation endpoints.
   */
  it('TC-PLT01-014-S03 never mounts the documentation in production, even when the switch is on', () => {
    let mounted = 0;
    bootstrap.apply(new FakeApp(), options({ docsEnabled: true, mountDocs: () => { mounted += 1; } }));
    expect(mounted).toBe(0);
  });

  it('TC-PLT01-014-S03 mounts the documentation outside production only when the switch is on', () => {
    let mounted = 0;
    const mountDocs = (): void => { mounted += 1; };
    bootstrap.apply(new FakeApp(), options({ appEnv: 'staging', docsEnabled: false, mountDocs }));
    expect(mounted).toBe(0);
    bootstrap.apply(new FakeApp(), options({ appEnv: 'staging', docsEnabled: true, mountDocs }));
    expect(mounted).toBe(1);
  });
});
