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

import type { AppEnvironment } from './env.js';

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
