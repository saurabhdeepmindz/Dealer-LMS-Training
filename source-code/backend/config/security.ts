/**
 * @file    security.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/security.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-01
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecurityConfig: lockout, session, cookie, limits, retry. Secure settings, transport, encryption, least rights. In plain words: Read every duration, threshold and cookie flag from it; never write a number in code.
 */

import { ConfigInvalidException } from '@libs/core';

/** Where the settings come from: the environment of the service (a plain object, so a test can give its own). */
export type SettingsSource = Readonly<Record<string, string | undefined>>;

export interface LockoutSettings { readonly maxFailures: number; readonly windowSeconds: number; readonly lockSeconds: number }
export interface SessionSettings {
  readonly accessTokenSeconds: number;
  readonly idleSeconds: number;
  readonly idleNoticeSeconds: number;
  readonly absoluteSeconds: number;
}
export interface CookieSettings { readonly secure: boolean; readonly httpOnly: boolean; readonly sameSite: 'strict' | 'lax' | 'none' }
export interface LimitSettings {
  readonly maxBodyBytes: number;
  readonly maxPageSize: number;
  readonly rateLimit: number;
  readonly rateWindowSeconds: number;
}
export interface RetrySettings {
  readonly maxAttempts: number;
  readonly baseDelayMs: number;
  readonly maxDelayMs: number;
  readonly timeoutMs: number;
  readonly breakerFailures: number;
  readonly breakerOpenSeconds: number;
  readonly maxConcurrent: number;
}

/** A whole number from 1 up, at most ten digits: no sign, no decimal point, no exponent, no spaces. */
const WHOLE = /^[1-9][0-9]{0,9}$/;
const SAME_SITE = ['strict', 'lax', 'none'] as const;

/**
 * SecurityConfig: lockout, session, cookie, limits, retry. Secure settings, transport, encryption, least rights.
 * In plain words: Read every duration, threshold and cookie flag from it; never write a number in code.
 * There is no default in this file: a missing or bad setting refuses the start (ConfigInvalidException) and names
 * the setting, never its value. The values live in the settings of each environment.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-01
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-01
 * @contract none
 * @ac       AC-US-PLT01-014-06
 * @owasp A05 AC-SEC-PLT-33
 * @dependencies ConfigInvalidException
 */
export class SecurityConfig {
  constructor(private readonly env: SettingsSource) {}

  /** SecurityConfig.lockout: how many failed sign-ins lock an account, in which window, for how long. */
  lockout(): LockoutSettings {
    return {
      maxFailures: this.whole('SEC_LOCKOUT_MAX_FAILURES'),
      windowSeconds: this.whole('SEC_LOCKOUT_WINDOW_SECONDS'),
      lockSeconds: this.whole('SEC_LOCKOUT_LOCK_SECONDS'),
    };
  }

  /** SecurityConfig.session: token, idle, idle notice and longest session times, in seconds. */
  session(): SessionSettings {
    const s = {
      accessTokenSeconds: this.whole('SEC_ACCESS_TOKEN_SECONDS'),
      idleSeconds: this.whole('SEC_SESSION_IDLE_SECONDS'),
      idleNoticeSeconds: this.whole('SEC_SESSION_IDLE_NOTICE_SECONDS'),
      absoluteSeconds: this.whole('SEC_SESSION_ABSOLUTE_SECONDS'),
    };
    if (s.idleNoticeSeconds >= s.idleSeconds) throw new ConfigInvalidException('SEC_SESSION_IDLE_NOTICE_SECONDS', 'invalid');
    if (s.absoluteSeconds < s.idleSeconds) throw new ConfigInvalidException('SEC_SESSION_ABSOLUTE_SECONDS', 'invalid');
    return s;
  }

  /** SecurityConfig.cookie: the flags of the session cookie. */
  cookie(): CookieSettings {
    return {
      secure: this.flag('SEC_COOKIE_SECURE'),
      httpOnly: this.flag('SEC_COOKIE_HTTP_ONLY'),
      sameSite: this.word('SEC_COOKIE_SAME_SITE', SAME_SITE),
    };
  }

  /** SecurityConfig.limits: body size, page size and the default rate rule. */
  limits(): LimitSettings {
    return {
      maxBodyBytes: this.whole('SEC_MAX_BODY_BYTES'),
      maxPageSize: this.whole('SEC_MAX_PAGE_SIZE'),
      rateLimit: this.whole('SEC_RATE_LIMIT'),
      rateWindowSeconds: this.whole('SEC_RATE_WINDOW_SECONDS'),
    };
  }

  /** SecurityConfig.retry: how often and how long to wait for an outside call, its time-out, the breaker and the cap on calls at once. */
  retry(): RetrySettings {
    const r = {
      maxAttempts: this.whole('SEC_RETRY_MAX_ATTEMPTS'),
      baseDelayMs: this.whole('SEC_RETRY_BASE_DELAY_MS'),
      maxDelayMs: this.whole('SEC_RETRY_MAX_DELAY_MS'),
      timeoutMs: this.whole('SEC_CALL_TIMEOUT_MS'),
      breakerFailures: this.whole('SEC_BREAKER_FAILURES'),
      breakerOpenSeconds: this.whole('SEC_BREAKER_OPEN_SECONDS'),
      maxConcurrent: this.whole('SEC_CALL_MAX_CONCURRENT'),
    };
    if (r.baseDelayMs > r.maxDelayMs) throw new ConfigInvalidException('SEC_RETRY_BASE_DELAY_MS', 'invalid');
    return r;
  }

  private raw(name: string): string {
    const value = this.env[name];
    if (value === undefined || value === '') throw new ConfigInvalidException(name, 'missing');
    return value;
  }

  private whole(name: string): number {
    const value = this.raw(name);
    if (!WHOLE.test(value)) throw new ConfigInvalidException(name, 'invalid');
    return Number(value);
  }

  private flag(name: string): boolean {
    const value = this.raw(name);
    if (value !== 'true' && value !== 'false') throw new ConfigInvalidException(name, 'invalid');
    return value === 'true';
  }

  private word<T extends string>(name: string, allowed: readonly T[]): T {
    const value = this.raw(name);
    const hit = allowed.find((a) => a === value);
    if (hit === undefined) throw new ConfigInvalidException(name, 'invalid');
    return hit;
  }
}
