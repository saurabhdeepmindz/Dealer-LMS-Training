/**
 * @file    safe-header-value.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-header-value.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-03
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SafeHeaderValue: clean. Input: only well-formed data, hostile text stays text. In plain words: Wrap any value written to a response header, log line or e-mail header.
 */

/**
 * SafeHeaderValue: clean. Input: only well-formed data, hostile text stays text.
 * In plain words: Wrap any value written to a response header, log line or e-mail header.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-03
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-03
 * @contract none
 * @ac       AC-US-PLT01-002-04
 * @owasp A03 AC-SEC-PLT-18
 * @dependencies none (framework only)
 */
export class SafeHeaderValue {
  private static readonly DEFAULT_MAX = 2000;
  /** Control characters, the delete character, the line separators and the next-line character. */
  private static readonly UNSAFE = /[\u0000-\u0008\u000a-\u001f\u007f-\u009f\u2028\u2029]/g;

  /**
   * SafeHeaderValue.clean: Line breaks removed from values going to headers, logs and e-mail headers
   * In plain words: removes line breaks and other control characters (a tab becomes a space) and cuts the value, so no extra header,
   * log entry or e-mail recipient can be written through it.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-03
   * @contract none
   * @ac       AC-US-PLT01-002-04
   */
  clean(value: unknown, maxLength: number = SafeHeaderValue.DEFAULT_MAX): string {
    const text = typeof value === 'string' ? value : typeof value === 'number' || typeof value === 'boolean' ? String(value) : '';
    return text.replace(/\t/g, ' ').replace(SafeHeaderValue.UNSAFE, '').slice(0, Math.max(0, maxLength));
  }

  /**
   * SafeHeaderValue.cleanAll: the same for a list of values.
   * In plain words: cleans each value of a list (for example the addresses of an e-mail header).
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-03
   * @contract none
   * @ac       AC-US-PLT01-002-04
   */
  cleanAll(values: readonly unknown[], maxLength: number = SafeHeaderValue.DEFAULT_MAX): string[] {
    return values.map((v) => this.clean(v, maxLength));
  }
}
