/**
 * @file    sri-hashes.ts
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/sri-hashes.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-05
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SriHashes: forUrl. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Add the hash when a layout loads a script or style from another origin.
 */

import { createHash } from 'node:crypto';

/** What goes on a script or style tag that points to another origin. */
export interface SriAttributes {
  readonly integrity: string;
  readonly crossOrigin: 'anonymous';
}

const ADDRESS = /^https:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?\/[A-Za-z0-9._~\-/]+$/;
const INTEGRITY = /^sha(256|384|512)-[A-Za-z0-9+/]+={0,2}$/;
const LENGTH: Readonly<Record<string, number>> = { '256': 44, '384': 64, '512': 88 };

/** The hashes written down for the files of other origins. Empty: the page loads nothing from another origin. */
export const SRI_HASHES: Readonly<Record<string, string>> = Object.freeze({});

/**
 * SriHashes: forUrl. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Add the hash when a layout loads a script or style from another origin.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-05
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-05
 * @contract none
 * @ac       AC-US-PLT01-003-04
 * @owasp A08 AC-SEC-PLT-52
 * @dependencies none (framework only)
 */
export class SriHashes {
  private readonly hashes: ReadonlyMap<string, string>;

  constructor(hashes: Readonly<Record<string, string>> = SRI_HASHES) {
    for (const [url, hash] of Object.entries(hashes)) {
      const m = INTEGRITY.exec(hash);
      if (!ADDRESS.test(url) || !m || hash.length - `sha${m[1]}-`.length !== LENGTH[m[1] as string]) {
        throw new Error(`SriHashes: the entry for "${url}" is not an https address with a sha256, sha384 or sha512 value`);
      }
    }
    this.hashes = new Map(Object.entries(hashes));
  }

  /** The hash of some bytes, in the form of the integrity attribute (sha384, base64). */
  static compute(bytes: Uint8Array): string {
    return `sha384-${createHash('sha384').update(bytes).digest('base64')}`;
  }

  /**
   * SriHashes.forUrl: Cross-origin script and style carry a hash
   * In plain words: for a file of the site itself (a path with no host) nothing is needed; for a file of another origin the
   * written hash is returned with `crossorigin=anonymous`; a file with no written hash is refused, so it cannot be loaded.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-05
   * @contract none
   * @ac       AC-US-PLT01-003-04
   */
  forUrl(url: string): SriAttributes | null {
    if (typeof url !== 'string') throw new Error('SriHashes: the address is not text');
    if (/^\/(?!\/)[^\\]*$/.test(url)) return null;
    const hash = this.hashes.get(url);
    if (!hash) throw new Error(`SriHashes: no written hash for "${url.slice(0, 80)}"; it is not loaded`);
    return { integrity: hash, crossOrigin: 'anonymous' };
  }

  /** True when the bytes are the file that the written hash was made for. */
  matches(url: string, bytes: Uint8Array): boolean {
    const hash = this.hashes.get(url);
    if (!hash) return false;
    const algorithm = hash.slice(0, hash.indexOf('-'));
    return `${algorithm}-${createHash(algorithm).update(bytes).digest('base64')}` === hash;
  }
}
