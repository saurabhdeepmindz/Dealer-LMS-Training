/**
 * @file    database.spec.ts
 * @module  Config
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-03
 * @tc      TC-PLT01-014-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database connection uses secure transport (checked certificate, TLS 1.2 or higher) in every
 * environment except a developer machine.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DatabaseTlsConfig } from './database.js';

describe('DatabaseTlsConfig.options', () => {
  const config = new DatabaseTlsConfig();

  /**
   * @tc TC-PLT01-014-S01
   * @ac AC-US-PLT01-014-01
   * @owasp A02 AC-SEC-PLT-06
   * Given the database settings, when they are read, then secure transport is on.
   */
  it.each(['test', 'staging', 'production'] as const)('TC-PLT01-014-S01 turns on checked TLS 1.2 or higher in %s', (env) => {
    expect(config.options(env)).toEqual({ ssl: { rejectUnauthorized: true, minVersion: 'TLSv1.2' } });
  });

  it('TC-PLT01-014-S01 turns TLS off only on a developer machine', () => {
    expect(config.options('local')).toEqual({ ssl: false });
  });

  it('adds the trusted certificate of the database when one is given, and keeps the checks on', () => {
    const o = config.options('production', '-----BEGIN CERTIFICATE-----\nAAAA\n-----END CERTIFICATE-----');
    expect(o.ssl).toMatchObject({ rejectUnauthorized: true, minVersion: 'TLSv1.2', ca: expect.stringContaining('CERTIFICATE') });
  });

  it('never turns the certificate check off in the code', () => {
    const text = readFileSync(join(import.meta.dirname, 'database.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(text).not.toMatch(/rejectUnauthorized\s*:\s*false/);
    expect(text).not.toMatch(/NODE_TLS_REJECT_UNAUTHORIZED/);
  });
});
