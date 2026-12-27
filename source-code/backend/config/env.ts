/**
 * @file    env.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/env.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-02
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * EnvSchema: parse. Secure settings, transport, encryption, least rights. In plain words: Add a setting here (and in .env.example) for each new environment value.
 */

import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

export type AppEnvironment = 'local' | 'test' | 'staging' | 'production';

/** The typed settings of one environment. */
export interface EnvSettings {
  readonly appEnv: AppEnvironment;
  readonly databaseUrl: string;
  readonly cacheUrl: string;
  readonly publicBaseUrl: string;
  readonly docsEnabled: boolean;
  readonly debugEnabled: boolean;
}

const ENVIRONMENTS: readonly AppEnvironment[] = ['local', 'test', 'staging', 'production'];

/**
 * EnvSchema: parse. Secure settings, transport, encryption, least rights.
 * In plain words: Add a setting here (and in config/settings.example.env) for each new environment value.
 * Nothing in this file is a value: no address, user, password or key. Each environment hands in its own settings
 * (by default those of the running process) and gets them back typed, or the start is refused with the setting name.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-02
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-02
 * @contract none
 * @ac       AC-US-PLT01-014-04
 * @owasp A05 AC-SEC-PLT-31
 * @dependencies ConfigInvalidException
 */
export class EnvSchema {
  /**
   * EnvSchema.parse: reads the environment settings and returns them typed.
   * In plain words: throws ConfigInvalidException naming the first setting that is missing or invalid.
   *
   * @story    US-PLT01-014
   * @subtask  ST-PLT01-014-BE-02
   * @contract none
   * @ac       AC-US-PLT01-014-04
   */
  parse(source: SettingsSource = process.env): EnvSettings {
    return {
      appEnv: this.word(source, 'APP_ENV', ENVIRONMENTS),
      databaseUrl: this.url(source, 'DATABASE_URL', ['postgresql:', 'postgres:']),
      cacheUrl: this.url(source, 'CACHE_URL', ['redis:', 'rediss:']),
      publicBaseUrl: this.url(source, 'PUBLIC_BASE_URL', ['http:', 'https:']),
      docsEnabled: this.flag(source, 'DOCS_ENABLED'),
      debugEnabled: this.flag(source, 'DEBUG_ENABLED'),
    };
  }

  private raw(source: SettingsSource, name: string): string {
    const value = source[name];
    if (value === undefined || value === '') throw new ConfigInvalidException(name, 'missing');
    return value;
  }

  private word<T extends string>(source: SettingsSource, name: string, allowed: readonly T[]): T {
    const value = this.raw(source, name);
    const hit = allowed.find((a) => a === value);
    if (hit === undefined) throw new ConfigInvalidException(name, 'invalid');
    return hit;
  }

  private flag(source: SettingsSource, name: string): boolean {
    const value = this.raw(source, name);
    if (value !== 'true' && value !== 'false') throw new ConfigInvalidException(name, 'invalid');
    return value === 'true';
  }

  private url(source: SettingsSource, name: string, schemes: readonly string[]): string {
    const value = this.raw(source, name);
    try {
      const parsed = new URL(value);
      if (schemes.includes(parsed.protocol) && parsed.hostname !== '') return value;
    } catch {
      // not an address: fall through to the refusal below, which names the setting and not the value
    }
    throw new ConfigInvalidException(name, 'invalid');
  }
}
