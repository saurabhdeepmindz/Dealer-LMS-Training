/**
 * @file    breached-password-list.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/breached-password-list.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-05
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BreachedPasswordList: contains. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Used by PasswordPolicy.
 */

const normal = (v: string): string => v.normalize('NFKC').toLowerCase();

/**
 * BreachedPasswordList: contains. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Used by PasswordPolicy.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-05
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-05
 * @contract none
 * @ac       AC-US-PLT01-009-04
 * @dependencies none (framework only)
 */
export class BreachedPasswordList {
  private readonly entries: ReadonlySet<string>;

  constructor(entries: Iterable<string>) {
    this.entries = new Set([...entries].filter((e) => typeof e === 'string' && e.trim() !== '').map((e) => normal(e.trim())));
  }

  /** One password per line; a line that starts with # and a blank line are skipped. */
  static fromText(text: string): BreachedPasswordList {
    return new BreachedPasswordList(String(text).split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#')));
  }

  get size(): number {
    return this.entries.size;
  }

  /** True when the whole candidate is on the list (letter case does not matter). */
  contains(candidate: string): boolean {
    return typeof candidate === 'string' && candidate !== '' && this.entries.has(normal(candidate));
  }
}
