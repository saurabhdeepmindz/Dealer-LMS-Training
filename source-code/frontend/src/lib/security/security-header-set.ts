/**
 * @file    security-header-set.ts
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/security-header-set.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-03
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecurityHeaderSet: build. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Header set on every response.
 */

/** Outside sources that the page may use besides itself. Each must be an exact https origin. */
export interface HeaderSources {
  readonly connect?: readonly string[];
  readonly media?: readonly string[];
  readonly image?: readonly string[];
}

export type HeaderMap = Readonly<Record<string, string>>;

const ORIGIN = /^https:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?$/;
const NONCE = /^[A-Za-z0-9+/=_-]{16,}$/;

/**
 * SecurityHeaderSet: build. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Header set on every response.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-03
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-03
 * @contract none
 * @ac       AC-US-PLT01-003-02
 * @owasp A05 AC-SEC-PLT-27
 * @dependencies none (framework only)
 */
export class SecurityHeaderSet {
  private readonly sources: Required<HeaderSources>;

  constructor(sources: HeaderSources = {}) {
    for (const list of [sources.connect, sources.media, sources.image]) {
      for (const origin of list ?? []) {
        if (!ORIGIN.test(origin)) throw new Error(`SecurityHeaderSet: "${origin}" is not an exact https origin`);
      }
    }
    this.sources = { connect: [...(sources.connect ?? [])], media: [...(sources.media ?? [])], image: [...(sources.image ?? [])] };
  }

  /** A new random nonce for one response (16 bytes from the secure source of the runtime, base64). */
  static newNonce(): string {
    const bytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(bytes);
    return btoa(String.fromCharCode(...bytes));
  }

  /**
   * SecurityHeaderSet.build: Header set on every response
   * In plain words: the headers of one page response: a content policy that carries the nonce of this response, no content-type
   * guessing, frame protection, the referrer policy, the transport policy and the browser features switched off.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-03
   * @contract none
   * @ac       AC-US-PLT01-003-02
   */
  build(nonce: string): HeaderMap {
    if (typeof nonce !== 'string' || !NONCE.test(nonce)) throw new Error('SecurityHeaderSet: the nonce is missing or too weak');
    return Object.freeze({
      'Content-Security-Policy': this.policy(nonce),
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
      'Permissions-Policy': 'camera=(), geolocation=(), microphone=(self)',
    });
  }

  private policy(nonce: string): string {
    const list = (self: string, extra: readonly string[]): string => [self, ...extra].join(' ');
    return [
      "default-src 'self'",
      `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
      `style-src 'self' 'nonce-${nonce}'`,
      `img-src ${list("'self' data: blob:", this.sources.image)}`,
      "font-src 'self'",
      `connect-src ${list("'self'", this.sources.connect)}`,
      `media-src ${list("'self'", this.sources.media)}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      'upgrade-insecure-requests',
    ].join('; ');
  }
}
