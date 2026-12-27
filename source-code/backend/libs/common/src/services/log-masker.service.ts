/**
 * @file    log-masker.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/log-masker.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-02
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * LogMasker: mask, maskLine. Nothing sensitive in answers and logs, no failure detail. In plain words: Used by the logger; call mask(object) before any manual log of a record.
 */

import { SensitiveFieldList } from '../constants/sensitive-fields.constant.js';

const MASK = '***';
const MAX_DEPTH = 20;
const PHONE_NAMES = new Set(['mobilenumber', 'phone']);
/** key, separator and value of a "key=value", "key: value" or "key":"value" pair inside a line */
const PAIR = /(["']?)([A-Za-z][A-Za-z0-9_-]*)\1(\s*[:=]\s*)(["']?)(Bearer\s+)?([^\s,;"'}&]+)/g;
const BEARER = /Bearer\s+[A-Za-z0-9._~+/=-]+/g;
const JWT = /eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*/g;

/**
 * LogMasker: mask, maskLine. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Used by the logger; call mask(object) before any manual log of a record.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-02
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-02
 * @contract none
 * @ac       AC-US-PLT01-011-01
 * @ac       AC-US-PLT01-011-04
 * @owasp A09 AC-SEC-PLT-56
 * @dependencies SensitiveFieldList
 */
export class LogMasker {
  /**
   * LogMasker.mask: Test-run logs scanned for secrets and unmasked values
   * In plain words: returns a copy of any value in which every sensitive field is masked; the original is not changed.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-02
   * @contract none
   * @ac       AC-US-PLT01-011-04
   */
  mask(value: unknown): unknown {
    return this.walk(value, new WeakSet<object>(), 0);
  }

  /**
   * LogMasker.maskLine: maskLine of LogMasker.
   * In plain words: hides the value of every sensitive "name=value" pair, every bearer token and every JWT in one text line.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-02
   * @contract none
   * @ac       AC-US-PLT01-011-01
   * @ac       AC-US-PLT01-011-04
   */
  maskLine(line: string): string {
    return line
      .replace(PAIR, (whole, q: string, key: string, sep: string, vq: string, bearer: string | undefined, val: string) => {
        const name = this.normalise(key);
        if (!SensitiveFieldList.includes(name)) return whole;
        return `${q}${key}${q}${sep}${vq}${this.maskValue(name, val)}`;
      })
      .replace(BEARER, `Bearer ${MASK}`)
      .replace(JWT, MASK);
  }

  private walk(value: unknown, seen: WeakSet<object>, depth: number): unknown {
    if (typeof value === 'string') return this.maskLine(value);
    if (value === null || typeof value !== 'object') return value;
    if (value instanceof Date) return value.toISOString();
    if (seen.has(value)) return '[Circular]';
    if (depth >= MAX_DEPTH) return '[Too deep]';
    seen.add(value);
    if (value instanceof Error) return { name: value.name, message: this.maskLine(value.message) };
    if (Array.isArray(value)) return value.map((item) => this.walk(item, seen, depth + 1));
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      const name = this.normalise(key);
      out[key] = SensitiveFieldList.includes(name) ? this.maskValue(name, item) : this.walk(item, seen, depth + 1);
    }
    return out;
  }

  private maskValue(name: string, value: unknown): string {
    if (!PHONE_NAMES.has(name)) return MASK;
    const digits = String(value).replace(/\D/g, '');
    return digits.length >= 4 ? `******${digits.slice(-4)}` : MASK;
  }

  private normalise(key: string): string {
    return key.toLowerCase().replace(/[_-]/g, '');
  }
}
