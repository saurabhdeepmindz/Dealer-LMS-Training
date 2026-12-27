/**
 * @file    startup-check.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/startup-check.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-04
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * StartupCheck: run. Secure settings, transport, encryption, least rights. In plain words: Called by main.ts of every app and of every command tool.
 */

import { ConfigInvalidException } from '../errors/config-invalid.exception.js';

/** The settings as the check sees them: a plain object of text values (the environment of the process). */
export type StartupSource = Readonly<Record<string, string | undefined>>;

/** What the check needs of the typed environment settings (EnvSchema.parse gives this and more). */
export interface StartupEnv {
  readonly appEnv: string;
  readonly databaseUrl: string;
  readonly cacheUrl: string;
  readonly publicBaseUrl: string;
  readonly docsEnabled: boolean;
  readonly debugEnabled: boolean;
}

/** What the check needs of SecurityConfig: the five groups, each read once. */
export interface StartupSecurity {
  lockout(): unknown;
  session(): { readonly idleSeconds: number };
  cookie(): { readonly secure: boolean };
  limits(): unknown;
  retry(): unknown;
}

export interface StartupDependencies {
  readonly envSchema: { parse(source: StartupSource): StartupEnv };
  readonly securityConfig: (source: StartupSource) => StartupSecurity;
}

export interface StartupReport<E = StartupEnv> {
  readonly env: E;
  readonly security: {
    readonly lockout: unknown;
    readonly session: { readonly idleSeconds: number };
    readonly cookie: { readonly secure: boolean };
    readonly limits: unknown;
    readonly retry: unknown;
  };
}

/** Passwords and users that ship as the default of a product or that everybody tries first (compared in lower case). */
const DEFAULT_PASSWORDS = ['password', 'passw0rd', 'postgres', 'admin', 'root', 'changeme', 'change_me', 'secret', 'test', 'example', 'default', '123456', 'qwerty'];
const DEFAULT_USERS = ['postgres', 'root', 'admin', 'administrator', 'sa'];

/**
 * StartupCheck: run. Secure settings, transport, encryption, least rights.
 * In plain words: Called by main.ts of every app and of every command tool. It loads the typed settings, reads every
 * security number and flag, and in production also refuses a default credential, the documentation or debug switch on,
 * and a plain-text transport. The first failure stops the start with a message that names the setting, never its value.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-04
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-04
 * @contract none
 * @ac       AC-US-PLT01-014-06
 * @ac       AC-US-PLT01-014-03
 * @owasp A05 AC-SEC-PLT-29
 * @dependencies EnvSchema.parse, SecurityConfig
 */
export class StartupCheck {
  constructor(private readonly deps: StartupDependencies) {}

  /**
   * StartupCheck.run: No default credential, no debug or documentation endpoint in production
   * In plain words: returns the typed settings, or throws ConfigInvalidException naming the first bad setting.
   *
   * @story    US-PLT01-014
   * @subtask  ST-PLT01-014-BE-04
   * @contract none
   * @ac       AC-US-PLT01-014-03
   * @dependencies EnvSchema.parse
   */
  run(source: StartupSource): StartupReport {
    const env = this.deps.envSchema.parse(source);
    const config = this.deps.securityConfig(source);
    const security = {
      lockout: config.lockout(),
      session: config.session(),
      cookie: config.cookie(),
      limits: config.limits(),
      retry: config.retry(),
    };
    if (env.appEnv === 'production') this.checkProduction(env, security.cookie);
    return { env, security };
  }

  private checkProduction(env: StartupEnv, cookie: { readonly secure: boolean }): void {
    if (env.docsEnabled) throw new ConfigInvalidException('DOCS_ENABLED', 'invalid');
    if (env.debugEnabled) throw new ConfigInvalidException('DEBUG_ENABLED', 'invalid');
    if (StartupCheck.hasDefaultCredential(env.databaseUrl)) throw new ConfigInvalidException('DATABASE_URL', 'invalid');
    if (!env.cacheUrl.startsWith('rediss:')) throw new ConfigInvalidException('CACHE_URL', 'invalid');
    if (!env.publicBaseUrl.startsWith('https:')) throw new ConfigInvalidException('PUBLIC_BASE_URL', 'invalid');
    if (!cookie.secure) throw new ConfigInvalidException('SEC_COOKIE_SECURE', 'invalid');
  }

  /** True when the address has no password, a default password or a default administrator user. */
  private static hasDefaultCredential(address: string): boolean {
    const url = new URL(address);
    const user = decodeURIComponent(url.username).toLowerCase();
    const password = decodeURIComponent(url.password).toLowerCase();
    return password === '' || DEFAULT_PASSWORDS.includes(password) || DEFAULT_USERS.includes(user);
  }
}
