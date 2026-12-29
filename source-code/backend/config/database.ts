/**
 * @file    database.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/database.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-03
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * DatabaseTlsConfig: options. Secure settings, transport, encryption, least rights. In plain words: Helps the platform keep this promise: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls.
 */

import { ConfigInvalidException } from '@libs/core';
import type { AppEnvironment } from './env.js';
import type { SettingsSource } from './security.js';

/** What the database client is given for its connection. `ssl: false` is returned only for a developer machine. */
export interface DatabaseTlsOptions {
  readonly ssl: false | { readonly rejectUnauthorized: true; readonly minVersion: 'TLSv1.2'; readonly ca?: string };
}

/**
 * DatabaseTlsConfig: options. Secure settings, transport, encryption, least rights.
 * In plain words: Helps the platform keep this promise: Given any request over plain HTTP, when it reaches the entry
 * point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls.
 * The certificate is always checked and the lowest version is TLS 1.2; only `local` runs without TLS.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-03
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-03
 * @contract none
 * @ac       AC-US-PLT01-014-01
 * @dependencies none (framework only)
 */
export class DatabaseTlsConfig {
  /**
   * DatabaseTlsConfig.options: the TLS options of the database connection for an environment.
   * In plain words: `ca` is the public certificate of the database authority, when the environment gives one.
   *
   * @story    US-PLT01-014
   * @subtask  ST-PLT01-014-BE-03
   * @contract none
   * @ac       AC-US-PLT01-014-01
   */
  options(appEnv: AppEnvironment, caCertificate?: string): DatabaseTlsOptions {
    if (appEnv === 'local') return { ssl: false };
    const base = { rejectUnauthorized: true, minVersion: 'TLSv1.2' } as const;
    return { ssl: caCertificate ? { ...base, ca: caCertificate } : base };
  }
}

// @fix DEF-PLT-002
/** The three database roles: the application, the owner of the tables (migrations) and the cross-tenant jobs. */
export type DatabaseRole = 'app' | 'owner' | 'jobs';

export interface DatabaseConnection {
  readonly connection: {
    readonly host: string;
    readonly port: number;
    readonly database: string;
    readonly user: string;
    readonly password: string;
    readonly ssl: DatabaseTlsOptions['ssl'];
  };
  readonly pool: { readonly min: number; readonly max: number };
}

const ENVIRONMENTS: readonly AppEnvironment[] = ['local', 'test', 'staging', 'production'];
const DEFAULT_POOL_MAX = 10;

/**
 * DatabaseSettings: read. Connection of one role from the environment. A missing or bad setting is refused by its name; no value
 * is ever put in a message. Transport security comes from DatabaseTlsConfig.
 *
 * @story    DEF-PLT-002
 * @owasp A02 AC-SEC-PLT-06
 * @owasp A05
 * @dependencies DatabaseTlsConfig.options
 */
export class DatabaseSettings {
  static read(source: SettingsSource = process.env, role: DatabaseRole = 'app'): DatabaseConnection {
    const need = (name: string): string => {
      const value = source[name];
      if (value === undefined || value === '') throw new ConfigInvalidException(name, 'missing');
      return value;
    };
    const whole = (name: string, value: string, highest: number): number => {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 1 || n > highest) throw new ConfigInvalidException(name, 'invalid');
      return n;
    };
    const appEnv = ENVIRONMENTS.find((e) => e === need('APP_ENV'));
    if (appEnv === undefined) throw new ConfigInvalidException('APP_ENV', 'invalid');
    return {
      connection: {
        host: need('DB_HOST'),
        port: whole('DB_PORT', need('DB_PORT'), 65535),
        database: need('DB_NAME'),
        user: `dealer_${role}`,
        password: need(`DB_${role.toUpperCase()}_PASSWORD`),
        ...new DatabaseTlsConfig().options(appEnv, source.DB_CA_CERT || undefined),
      },
      pool: { min: 0, max: whole('DB_POOL_MAX', source.DB_POOL_MAX || String(DEFAULT_POOL_MAX), 100) },
    };
  }
}
