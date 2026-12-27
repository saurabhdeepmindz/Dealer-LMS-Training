/**
 * @file    env.spec.ts
 * @module  Config
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-02
 * @tc      TC-PLT01-014-S04, TC-PLT01-014-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each environment reads its own settings; no production value is written in the code or in the
 * example settings file; a missing or bad setting refuses the start and names the setting.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ConfigInvalidException } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { EnvSchema } from './env.js';
import { SecurityConfig } from './security.js';

const LOCAL = {
  APP_ENV: 'local',
  DATABASE_URL: 'postgresql://app@localhost:5432/lms',
  CACHE_URL: 'redis://localhost:6379',
  PUBLIC_BASE_URL: 'http://localhost:3000',
  DOCS_ENABLED: 'true',
  DEBUG_ENABLED: 'true',
};
const PROD = {
  APP_ENV: 'production',
  DATABASE_URL: 'postgresql://svc:long-random-value@db.example.test:5432/lms',
  CACHE_URL: 'rediss://cache.example.test:6379',
  PUBLIC_BASE_URL: 'https://lms.example.test',
  DOCS_ENABLED: 'false',
  DEBUG_ENABLED: 'false',
};
const schema = new EnvSchema();
const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('EnvSchema.parse', () => {
  /**
   * @tc TC-PLT01-014-S04
   * @ac AC-US-PLT01-014-04
   * @owasp A05 AC-SEC-PLT-31
   * Given the repository, when it is searched, then no production value is stored; each environment reads its own settings.
   */
  it('TC-PLT01-014-S04 gives each environment its own typed settings from what it is given', () => {
    const local = schema.parse(LOCAL);
    const prod = schema.parse(PROD);
    expect(local).toEqual({
      appEnv: 'local', databaseUrl: LOCAL.DATABASE_URL, cacheUrl: LOCAL.CACHE_URL, publicBaseUrl: LOCAL.PUBLIC_BASE_URL,
      docsEnabled: true, debugEnabled: true,
    });
    expect(prod.appEnv).toBe('production');
    expect(prod.databaseUrl).toBe(PROD.DATABASE_URL);
    expect(prod.docsEnabled).toBe(false);
    expect(prod.databaseUrl).not.toBe(local.databaseUrl);
  });

  it('TC-PLT01-014-S04 holds no address, user, password or key in the code', () => {
    const text = readFileSync(join(import.meta.dirname, 'env.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(text).not.toMatch(/(postgres(ql)?|mysql|rediss?):\/\//);
    expect(text).not.toMatch(/localhost|127\.0\.0\.1|password\s*[:=]/i);
  });

  it('TC-PLT01-014-S04 example settings file holds only placeholders and parses with both classes', () => {
    const file = readFileSync(join(import.meta.dirname, 'settings.example.env'), 'utf8');
    const lines = file.split('\n').filter((l) => l.trim() !== '' && !l.startsWith('#'));
    const settings = Object.fromEntries(lines.map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
    expect(schema.parse(settings).appEnv).toBe('local');
    expect(() => {
      const c = new SecurityConfig(settings);
      c.lockout(); c.session(); c.cookie(); c.limits(); c.retry();
    }).not.toThrow();
    expect(file).not.toMatch(/APP_ENV=production/);
    expect(file).toMatch(/example/i);
  });

  it.each(Object.keys(LOCAL))('TC-PLT01-014-S06 refuses to start when %s is missing, and names it', (name) => {
    const copy: Record<string, string | undefined> = { ...LOCAL };
    delete copy[name];
    const e = refusal(() => schema.parse(copy));
    expect(e.setting).toBe(name);
    expect(e.toBody('req-12345678').message).toBe(`The setting ${name} is missing.`);
  });

  it.each([
    ['APP_ENV', 'prod'],
    ['DATABASE_URL', 'not a url'],
    ['DATABASE_URL', 'http://db.example.test/lms'],
    ['CACHE_URL', 'http://cache'],
    ['PUBLIC_BASE_URL', 'ftp://x'],
    ['DOCS_ENABLED', 'yes'],
    ['DEBUG_ENABLED', '0'],
  ])('TC-PLT01-014-S06 refuses %s = %j as invalid and never repeats the value', (name, value) => {
    const e = refusal(() => schema.parse({ ...LOCAL, [name]: value }));
    expect(e.setting).toBe(name);
    expect(e.toBody('r').message).toBe(`The setting ${name} is invalid.`);
    expect(JSON.stringify(e.toBody('r'))).not.toContain(value);
  });

  it('an empty source refuses the start at the first required setting', () => {
    const e = refusal(() => schema.parse({}));
    expect(e.setting).toBe('APP_ENV');
  });
});
