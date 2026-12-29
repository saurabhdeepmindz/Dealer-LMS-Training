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
import { DatabaseSettings, DatabaseTlsConfig } from './database.js';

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

describe('DatabaseSettings.read (DEF-PLT-002)', () => {
  const env = { APP_ENV: 'local', DB_HOST: 'db.example.test', DB_PORT: '5432', DB_NAME: 'dealer', DB_APP_PASSWORD: 'synthetic-app', DB_OWNER_PASSWORD: 'synthetic-owner', DB_JOBS_PASSWORD: 'synthetic-jobs' };

  it.each([['app', 'dealer_app'], ['owner', 'dealer_owner'], ['jobs', 'dealer_jobs']] as const)('gives the %s role its own user and password', (role, user) => {
    expect(DatabaseSettings.read(env, role).connection).toEqual({ host: 'db.example.test', port: 5432, database: 'dealer', user, password: `synthetic-${role}`, ssl: false });
  });

  it('turns on checked TLS 1.2 everywhere but a developer machine, with the trusted certificate when given', () => {
    const { connection } = DatabaseSettings.read({ ...env, APP_ENV: 'production', DB_CA_CERT: 'synthetic-ca' }, 'app');
    expect(connection.ssl).toEqual({ rejectUnauthorized: true, minVersion: 'TLSv1.2', ca: 'synthetic-ca' });
  });

  it('keeps the pool small unless told otherwise', () => {
    expect(DatabaseSettings.read(env, 'app').pool).toEqual({ min: 0, max: 10 });
    expect(DatabaseSettings.read({ ...env, DB_POOL_MAX: '3' }, 'app').pool).toEqual({ min: 0, max: 3 });
  });

  it.each(['APP_ENV', 'DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_APP_PASSWORD'])('refuses a missing %s and names it, without any value', (name) => {
    const without = { ...env, [name]: '' };
    expect(() => DatabaseSettings.read(without, 'app')).toThrow(name);
    expect(() => DatabaseSettings.read(without, 'app')).not.toThrow(/synthetic/);
  });

  it.each([['DB_PORT', 'x'], ['DB_PORT', '70000'], ['DB_POOL_MAX', '0'], ['APP_ENV', 'moon']])('refuses %s = %s', (name, value) => {
    expect(() => DatabaseSettings.read({ ...env, [name]: value }, 'app')).toThrow(name);
  });
});
