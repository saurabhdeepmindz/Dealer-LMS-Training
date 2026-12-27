/**
 * @file    session-cookie.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/session-cookie.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-07
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionCookieWriter: write, clear. Sessions: token, expiry, rotation, one way to end. In plain words: Sign-in and sign-out operations use it; flags come from SecurityConfig.
 */

/** The flags of the cookie, read by the caller from SecurityConfig.cookie(). */
export interface CookieFlags {
  readonly secure: boolean;
  readonly httpOnly: boolean;
  readonly sameSite: 'strict' | 'lax' | 'none';
}

export interface CookieOptions {
  readonly name?: string;
  /** Local development only: allows a cookie without the Secure flag. */
  readonly allowInsecureForLocal?: boolean;
}

/** What the writer needs from the response (the shape of an Express or Fastify reply). */
export interface CookieResponse {
  getHeader(name: string): unknown;
  setHeader(name: string, value: string | string[]): unknown;
}

const PLAIN = /^[A-Za-z0-9._~+/=-]{1,2048}$/;
const NAME = /^[A-Za-z0-9_-]{1,64}$/;
const SAME_SITE = { strict: 'Strict', lax: 'Lax' } as const;

/**
 * SessionCookieWriter: write, clear. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Sign-in and sign-out operations use it; flags come from SecurityConfig.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-07
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-07
 * @contract none
 * @ac       AC-US-PLT01-010-02
 * @dependencies none (framework only)
 */
export class SessionCookieWriter {
  private readonly name: string;

  constructor(private readonly flags: CookieFlags, options: CookieOptions = {}) {
    this.name = options.name ?? 'session';
    if (!NAME.test(this.name)) throw new Error('SessionCookieWriter: the cookie name must be plain characters');
    if (flags?.httpOnly !== true) throw new Error('SessionCookieWriter: the cookie must be http-only');
    if (flags.sameSite !== 'strict' && flags.sameSite !== 'lax') throw new Error('SessionCookieWriter: the same-site flag must be strict or lax');
    if (flags.secure !== true && options.allowInsecureForLocal !== true) throw new Error('SessionCookieWriter: the cookie must be secure');
  }

  /** Sets the session cookie: not readable by page scripts, secure transport only, not sent on cross-site requests. */
  write(res: CookieResponse, value: string, maxAgeSeconds: number): void {
    if (typeof value !== 'string' || !PLAIN.test(value)) throw new Error('SessionCookieWriter.write: the value is not a plain token');
    if (!Number.isInteger(maxAgeSeconds) || maxAgeSeconds < 1) throw new Error('SessionCookieWriter.write: the time must be a whole number of seconds');
    this.append(res, `${this.name}=${value}; Max-Age=${maxAgeSeconds}; ${this.attributes()}`);
  }

  /** Clears the cookie on the response: an empty value that has already ended, with the same flags. */
  clear(res: CookieResponse): void {
    this.append(res, `${this.name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; ${this.attributes()}`);
  }

  private attributes(): string {
    const same = SAME_SITE[this.flags.sameSite as 'strict' | 'lax'];
    return ['Path=/', 'HttpOnly', ...(this.flags.secure ? ['Secure'] : []), `SameSite=${same}`].join('; ');
  }

  private append(res: CookieResponse, cookie: string): void {
    const existing = res.getHeader('Set-Cookie');
    const list = existing === undefined ? [] : Array.isArray(existing) ? (existing as string[]) : [String(existing)];
    res.setHeader('Set-Cookie', [...list, cookie]);
  }
}
