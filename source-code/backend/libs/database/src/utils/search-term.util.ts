/**
 * @file    search-term.util.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/search-term.util.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-05
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SearchTerm: toLikePattern. Input: only well-formed data, hostile text stays text. In plain words: Wrap a user search text before it goes to a repository filter.
 */

export type LikeMode = 'contains' | 'prefix' | 'exact';

/**
 * SearchTerm: toLikePattern. Input: only well-formed data, hostile text stays text.
 * In plain words: Wrap a user search text before it goes to a repository filter.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-05
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-05
 * @contract none
 * @ac       AC-US-PLT01-002-02
 * @dependencies none (framework only)
 */
export class SearchTerm {
  /** Put after the LIKE with the bound pattern, so the backslash is the escape character. */
  static readonly ESCAPE_CLAUSE = "ESCAPE '\\'";
  private static readonly MAX = 100;

  /**
   * SearchTerm.toLikePattern: hostile strings stay plain text
   * In plain words: turns a search text into a LIKE pattern for a BOUND parameter: control characters go, the pattern characters
   * (backslash, percent, underscore) are escaped, and quotes or comment marks stay plain letters.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-05
   * @contract none
   * @ac       AC-US-PLT01-002-02
   */
  toLikePattern(term: unknown, mode: LikeMode = 'contains'): string {
    if (mode !== 'contains' && mode !== 'prefix' && mode !== 'exact') throw new Error('SearchTerm: unknown mode');
    const text = typeof term === 'string' ? term : '';
    const plain = text.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, '').trim().slice(0, SearchTerm.MAX);
    const escaped = plain.replace(/[\\%_]/g, (c) => `\\${c}`);
    if (mode === 'exact') return escaped;
    if (mode === 'prefix') return `${escaped}%`;
    return escaped === '' ? '%' : `%${escaped}%`;
  }
}
