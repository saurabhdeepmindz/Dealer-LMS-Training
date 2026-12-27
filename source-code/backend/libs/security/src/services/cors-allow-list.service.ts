/**
 * @file    cors-allow-list.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/cors-allow-list.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-BE-01
 * @story   US-PLT01-003
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CorsAllowList: isAllowed. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Used once in each app's start-up; origins come from config.
 */

export interface CorsAllowOptions {
  /** Allow plain http for localhost and 127.0.0.1 (local development only). */
  readonly allowLocal?: boolean;
}

/** What the server's CORS layer needs: the origin check as a callback. */
export interface CorsOptions {
  readonly origin: (origin: string | undefined, callback: (error: Error | null, allow?: boolean) => void) => void;
  readonly credentials: true;
  readonly methods: readonly string[];
  readonly maxAge: number;
}

/**
 * CorsAllowList: isAllowed. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Used once in each app's start-up; origins come from config.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-BE-01
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-BE-01
 * @contract none
 * @ac       AC-US-PLT01-003-03
 * @dependencies none (framework only)
 */
export class CorsAllowList {
  private static readonly SECURE = /^https:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?$/;
  private static readonly LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
  private readonly origins: ReadonlySet<string>;

  constructor(origins: readonly string[], options: CorsAllowOptions = {}) {
    for (const o of origins) CorsAllowList.assertOrigin(o, options.allowLocal === true);
    this.origins = new Set(origins);
  }

  /** Reads a setting of comma-separated origins; nothing or blanks give an empty list (every origin refused). */
  static fromSetting(setting: string | undefined, options: CorsAllowOptions = {}): CorsAllowList {
    const origins = (setting ?? '').split(',').map((s) => s.trim()).filter((s) => s !== '');
    return new CorsAllowList(origins, options);
  }

  /**
   * CorsAllowList.isAllowed: Origin not on the list is refused
   * In plain words: true only when the origin is written on the list, letter for letter; a missing, odd or unlisted origin is false.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-BE-01
   * @contract none
   * @ac       AC-US-PLT01-003-03
   */
  isAllowed(origin: unknown): boolean {
    return typeof origin === 'string' && this.origins.has(origin);
  }

  /** The options for the server's CORS layer (`app.enableCors`). The answer comes from the list, never a star. */
  corsOptions(): CorsOptions {
    return {
      origin: (origin, callback) => callback(null, this.isAllowed(origin)),
      credentials: true,
      methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],
      maxAge: 600,
    };
  }

  private static assertOrigin(origin: string, allowLocal: boolean): void {
    const secure = CorsAllowList.SECURE.test(origin);
    const local = allowLocal && CorsAllowList.LOCAL.test(origin);
    const port = /:(\d+)$/.exec(origin)?.[1];
    if ((!secure && !local) || (port !== undefined && Number(port) > 65535)) {
      throw new Error(`CorsAllowList: "${origin}" is not an exact origin (https, host, optional port)`);
    }
  }
}
