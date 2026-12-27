/**
 * @file    plt01-014-secure-start.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-IN-05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the six security tests of the story "Platform starts only with valid secure settings and runs
 * with encryption and least rights", run against the built classes, the Terraform and Docker files (read, not run:
 * no binary here) and the environment checklist. Results go to docs/releases/R1/sprints/S02/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { ConfigInvalidException, SecureBootstrap, StartupCheck, StandardErrorFilter } from '@libs/core';
import type { BootstrapApp } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { DatabaseTlsConfig } from '../../config/database.js';
import { EnvSchema } from '../../config/env.js';
import { SecurityConfig } from '../../config/security.js';

const BACKEND = join(import.meta.dirname, '..', '..');
const SOURCE = join(BACKEND, '..');
const read = (...p: string[]): string => readFileSync(join(SOURCE, ...p), 'utf8');
const code = (text: string): string => text.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
const { EnvironmentChecklist } = createRequire(import.meta.url)(join(BACKEND, 'scripts', 'security-gates', 'check-environment.cjs')) as {
  EnvironmentChecklist: new () => { run(o: { root: string }): unknown[] };
};

const EXAMPLE: Record<string, string> = Object.fromEntries(
  readFileSync(join(BACKEND, 'config', 'settings.example.env'), 'utf8')
    .split('\n').filter((l) => l.trim() !== '' && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);
const PROD: Record<string, string> = {
  ...EXAMPLE, APP_ENV: 'production',
  DATABASE_URL: 'postgresql://svc_lms:Zr7-vQ2m-long-random@db.example.test:5432/lms',
  CACHE_URL: 'rediss://cache.example.test:6379', PUBLIC_BASE_URL: 'https://lms.example.test',
  DOCS_ENABLED: 'false', DEBUG_ENABLED: 'false',
};
const startup = new StartupCheck({ envSchema: new EnvSchema(), securityConfig: (s) => new SecurityConfig(s) });
const refusal = (fn: () => unknown): ConfigInvalidException => {
  try { fn(); } catch (e) { return e as ConfigInvalidException; }
  throw new Error('expected a refusal');
};

class App implements BootstrapApp {
  middleware: Array<(req: any, res: any, next: () => void) => void> = [];
  use(h: (req: any, res: any, next: () => void) => void): void { this.middleware.push(h); }
  useGlobalGuards(): void {}
  useGlobalInterceptors(): void {}
  useGlobalPipes(): void {}
  useGlobalFilters(): void {}
}
const bootstrapOptions = (over: Record<string, unknown> = {}) => ({
  appEnv: 'production', publicBaseUrl: 'https://lms.example.test', maxBodyBytes: 1000, docsEnabled: true,
  trustForwardedProto: true, pieces: { standardErrorFilter: new StandardErrorFilter({ error: () => undefined } as never) }, ...over,
});
const send = (app: App, req: Record<string, unknown>) => {
  const out: { status?: number; body?: unknown; redirect?: [number, string]; passed: boolean } = { passed: false };
  const res = { status(c: number) { out.status = c; return this; }, json(b: unknown) { out.body = b; return this; }, redirect(c: number, u: string) { out.redirect = [c, u]; } };
  app.middleware[0](req, res, () => { out.passed = true; });
  return out;
};

describe('US-PLT01-014 security tests', () => {
  /**
   * @tc TC-PLT01-014-S01
   * @ac AC-US-PLT01-014-01
   * @owasp A02 AC-SEC-PLT-06 (plain HTTP refused; secure transport to database, cache and outside calls)
   * Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure
   * transport settings are on for the database, cache and outside calls.
   */
  it('TC-PLT01-014-S01 plain HTTP is redirected or refused, and the database, cache and public address use secure transport', () => {
    const app = new App();
    new SecureBootstrap().apply(app, bootstrapOptions());
    const get = send(app, { method: 'GET', url: '/a', headers: { host: 'evil.example', 'x-forwarded-proto': 'http' } });
    expect(get.redirect).toEqual([308, 'https://lms.example.test/a']);
    const post = send(app, { method: 'POST', url: '/a', headers: { 'x-forwarded-proto': 'http' } });
    expect([post.status, post.passed]).toEqual([426, false]);
    expect(new DatabaseTlsConfig().options('production')).toEqual({ ssl: { rejectUnauthorized: true, minVersion: 'TLSv1.2' } });
    for (const [name, value] of [['CACHE_URL', 'redis://cache.example.test:6379'], ['PUBLIC_BASE_URL', 'http://lms.example.test']]) {
      expect(refusal(() => startup.run({ ...PROD, [name]: value })).setting).toBe(name);
    }
    const tls = code(read('infra', 'terraform', 'edge-tls.tf'));
    expect(tls).toMatch(/status_code\s*=\s*"HTTP_301"/);
    expect(tls).toMatch(/ssl_policy\s*=\s*var\.edge_tls_policy/);
    expect(tls).toMatch(/default\s*=\s*"ELBSecurityPolicy-TLS13-1-2-2021-06"/);
  });

  /**
   * @tc TC-PLT01-014-S02
   * @ac AC-US-PLT01-014-02
   * @owasp A02 AC-SEC-PLT-07 (encryption at rest; keys in the key service)
   * Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on
   * and keys are held in a key service.
   */
  it('TC-PLT01-014-S02 files and backups are encrypted with a rotated key from the key service', () => {
    const tf = code(read('infra', 'terraform', 'encryption.tf'));
    expect(tf).toMatch(/resource\s+"aws_kms_key"\s+"data"[\s\S]*?enable_key_rotation\s*=\s*true/);
    expect(tf).toMatch(/sse_algorithm\s*=\s*"aws:kms"/);
    expect(tf).toMatch(/kms_master_key_id\s*=\s*aws_kms_key\.data\.arn/);
    expect(tf).toMatch(/resource\s+"aws_backup_vault"\s+"platform"[\s\S]*?kms_key_arn\s*=\s*aws_kms_key\.data\.arn/);
    expect(tf).not.toMatch(/AES256/);
    expect(tf).toMatch(/output\s+"data_key_arn"/);
  });

  /**
   * @tc TC-PLT01-014-S03
   * @ac AC-US-PLT01-014-03
   * @owasp A05 AC-SEC-PLT-29 (no default credential, no debug or documentation endpoint in production)
   * Given the production configuration, when it is inspected, then there are no default credentials and no debug or
   * documentation endpoints.
   */
  it('TC-PLT01-014-S03 production refuses default credentials, debug and documentation', () => {
    expect(startup.run(PROD).env.appEnv).toBe('production');
    expect(refusal(() => startup.run({ ...PROD, DEBUG_ENABLED: 'true' })).setting).toBe('DEBUG_ENABLED');
    expect(refusal(() => startup.run({ ...PROD, DOCS_ENABLED: 'true' })).setting).toBe('DOCS_ENABLED');
    expect(refusal(() => startup.run({ ...PROD, DATABASE_URL: 'postgresql://postgres:postgres@db.example.test:5432/lms' })).setting).toBe('DATABASE_URL');
    let mounted = 0;
    new SecureBootstrap().apply(new App(), bootstrapOptions({ mountDocs: () => { mounted += 1; } }));
    expect(mounted).toBe(0);
    expect(JSON.stringify(refusal(() => startup.run({ ...PROD, DATABASE_URL: 'postgresql://postgres:postgres@db.example.test:5432/lms' })).toBody('r'))).not.toContain('postgres:');
  });

  /**
   * @tc TC-PLT01-014-S04
   * @ac AC-US-PLT01-014-04
   * @owasp A05 AC-SEC-PLT-31 (no production value in the repository; each environment reads its own settings)
   * Given the repository, when it is searched, then no production value is stored; each environment reads its own
   * settings.
   */
  it('TC-PLT01-014-S04 the repository holds no production value and each environment reads its own settings', () => {
    expect(new EnvironmentChecklist().run({ root: SOURCE })).toEqual([]);
    const schema = new EnvSchema();
    expect(schema.parse(EXAMPLE).databaseUrl).not.toBe(schema.parse(PROD).databaseUrl);
    expect(refusal(() => schema.parse({})).setting).toBe('APP_ENV');
    const text = readFileSync(join(BACKEND, 'config', 'env.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(text).not.toMatch(/(postgres(ql)?|redis|rediss):\/\//);
  });

  /**
   * @tc TC-PLT01-014-S05
   * @ac AC-US-PLT01-014-05
   * @owasp A05 AC-SEC-PLT-32 (no administrator user; cloud rights limited, no wildcard)
   * Given a running service or container, when its settings are read, then it does not run as the administrator user
   * and holds only the cloud permissions it needs (no wildcard permissions).
   */
  it('TC-PLT01-014-S05 the container runs as a plain user and the service role has no wildcard right', () => {
    const docker = read('docker', 'Dockerfile.base').split('\n').map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#'));
    const users = docker.filter((l) => /^USER\s/.test(l));
    expect(users[users.length - 1]).toBe('USER 10001:10001');
    expect(users.filter((l) => /root|\s0(:|$)/.test(l))).toEqual([]);
    const roles = code(read('infra', 'terraform', 'task-roles.tf'));
    expect(roles).not.toMatch(/"\*"/);
    expect(roles).not.toMatch(/"[a-z0-9-]+:\*"/);
    expect(roles).not.toMatch(/AdministratorAccess|FullAccess|PowerUserAccess/);
    expect(roles).toMatch(/resources\s*=\s*\[aws_kms_key\.data\.arn\]/);
  });

  /**
   * @tc TC-PLT01-014-S06
   * @ac AC-US-PLT01-014-06
   * @owasp A05 AC-SEC-PLT-33 (start refused when a setting is missing or invalid; durations and flags from one place)
   * Given a service started with a required setting missing or invalid, when it starts, then it refuses to start and
   * names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it
   * from typed central configuration, never from a number or flag written in the code.
   */
  it('TC-PLT01-014-S06 a missing or bad setting refuses the start and names it; security numbers come from one place', () => {
    const { SEC_SESSION_IDLE_SECONDS: _gone, ...without } = EXAMPLE;
    const missing = refusal(() => startup.run(without));
    expect(missing.setting).toBe('SEC_SESSION_IDLE_SECONDS');
    expect(missing.toBody('req-12345678').message).toBe('The setting SEC_SESSION_IDLE_SECONDS is missing.');
    const bad = refusal(() => startup.run({ ...EXAMPLE, SEC_COOKIE_SAME_SITE: 'sideways-secret' }));
    expect(bad.setting).toBe('SEC_COOKIE_SAME_SITE');
    expect(JSON.stringify(bad.toBody('r'))).not.toContain('sideways');
    const config = new SecurityConfig({ ...EXAMPLE, SEC_SESSION_IDLE_SECONDS: '45' });
    expect(config.session().idleSeconds).toBe(45);
    const text = readFileSync(join(BACKEND, 'config', 'security.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const n of ['900', '28800', '1048576', '5000']) expect(text).not.toMatch(new RegExp(`\\b${n}\\b`));
  });
});
