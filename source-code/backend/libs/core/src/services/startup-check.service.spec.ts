/**
 * @file    startup-check.service.spec.ts
 * @module  Core
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-04
 * @tc      TC-PLT01-014-S06, TC-PLT01-014-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the service stops at start-up when a setting is missing or bad, and in production also when a
 * default credential, the documentation or debug switch, or a plain-text transport is found; the message names the
 * setting and never its value.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { EnvSchema } from '../../../../config/env.js';
import { SecurityConfig } from '../../../../config/security.js';
import { ConfigInvalidException } from '../errors/config-invalid.exception.js';
import { StartupCheck } from './startup-check.service.js';

const EXAMPLE = Object.fromEntries(
  readFileSync(join(import.meta.dirname, '..', '..', '..', '..', 'config', 'settings.example.env'), 'utf8')
    .split('\n')
    .filter((l) => l.trim() !== '' && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);
const PROD: Record<string, string> = {
  ...EXAMPLE,
  APP_ENV: 'production',
  DATABASE_URL: 'postgresql://svc_lms:Zr7-vQ2m-long-random@db.example.test:5432/lms',
  CACHE_URL: 'rediss://cache.example.test:6379',
  PUBLIC_BASE_URL: 'https://lms.example.test',
  DOCS_ENABLED: 'false',
  DEBUG_ENABLED: 'false',
};
const check = new StartupCheck({ envSchema: new EnvSchema(), securityConfig: (s) => new SecurityConfig(s) });
const refusal = (source: Record<string, string | undefined>): ConfigInvalidException => {
  try {
    check.run(source);
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected the start to be refused');
};

describe('StartupCheck.run', () => {
  /**
   * @tc TC-PLT01-014-S06
   * @ac AC-US-PLT01-014-06
   * @owasp A05 AC-SEC-PLT-33
   * Given a service started with a required setting missing or invalid, when it starts, then it refuses and names the setting.
   */
  it('TC-PLT01-014-S06 lets a developer machine with the example settings start', () => {
    const report = check.run(EXAMPLE);
    expect(report.env.appEnv).toBe('local');
    expect(report.security.session.idleSeconds).toBe(90);
  });

  it('TC-PLT01-014-S06 refuses a missing environment setting and names it', () => {
    const { DATABASE_URL: _gone, ...rest } = EXAMPLE;
    expect(refusal(rest).setting).toBe('DATABASE_URL');
  });

  it.each(['SEC_LOCKOUT_MAX_FAILURES', 'SEC_SESSION_IDLE_SECONDS', 'SEC_COOKIE_SECURE', 'SEC_MAX_PAGE_SIZE', 'SEC_RETRY_MAX_ATTEMPTS'])(
    'TC-PLT01-014-S06 refuses a missing security setting %s and names it',
    (name) => {
      const copy: Record<string, string | undefined> = { ...EXAMPLE };
      delete copy[name];
      expect(refusal(copy).setting).toBe(name);
    },
  );

  it('TC-PLT01-014-S06 refuses a bad security number, and the message does not carry the value', () => {
    const e = refusal({ ...EXAMPLE, SEC_RATE_LIMIT: 'lots-9f8e7d' });
    expect(e.setting).toBe('SEC_RATE_LIMIT');
    expect(e.message).not.toContain('9f8e7d');
  });

  /**
   * @tc TC-PLT01-014-S03
   * @ac AC-US-PLT01-014-03
   * @owasp A05 AC-SEC-PLT-29
   * Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints.
   */
  it('TC-PLT01-014-S03 lets a correct production configuration start', () => {
    expect(check.run(PROD).env.appEnv).toBe('production');
  });

  it.each([
    ['DOCS_ENABLED', 'true'],
    ['DEBUG_ENABLED', 'true'],
  ])('TC-PLT01-014-S03 refuses production with %s = %s', (name, value) => {
    expect(refusal({ ...PROD, [name]: value }).setting).toBe(name);
  });

  it.each([
    'postgresql://postgres:postgres@db.example.test:5432/lms',
    'postgresql://admin:admin@db.example.test:5432/lms',
    'postgresql://svc:changeme@db.example.test:5432/lms',
    'postgresql://svc:Password@db.example.test:5432/lms',
    'postgresql://svc@db.example.test:5432/lms',
    'postgresql://svc:@db.example.test:5432/lms',
    'postgresql://root:Zr7-vQ2m-long-random@db.example.test:5432/lms',
  ])('TC-PLT01-014-S03 refuses production with a default or empty database credential: %s', (url) => {
    const e = refusal({ ...PROD, DATABASE_URL: url });
    expect(e.setting).toBe('DATABASE_URL');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/postgres:|changeme|Password/);
  });

  it('TC-PLT01-014-S03 allows the same default credential outside production (a developer machine)', () => {
    expect(() => check.run({ ...EXAMPLE, DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/lms' })).not.toThrow();
  });

  it.each([
    ['CACHE_URL', 'redis://cache.example.test:6379'],
    ['PUBLIC_BASE_URL', 'http://lms.example.test'],
    ['SEC_COOKIE_SECURE', 'false'],
  ])('TC-PLT01-014-S03 refuses production with plain transport: %s = %s', (name, value) => {
    expect(refusal({ ...PROD, [name]: value }).setting).toBe(name);
  });

  it('stops at the first failure', () => {
    const e = refusal({ ...PROD, DOCS_ENABLED: 'true', DEBUG_ENABLED: 'true' });
    expect(e.setting).toBe('DOCS_ENABLED');
  });
});
