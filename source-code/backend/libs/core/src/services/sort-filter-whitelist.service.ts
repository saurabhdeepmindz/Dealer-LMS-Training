/**
 * @file    sort-filter-whitelist.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/sort-filter-whitelist.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-02
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SortFilterWhitelist: assertSort, assertFilter. Input: only well-formed data, hostile text stays text. In plain words: Give each list endpoint its allowed sort and filter names; call assert before the repository.
 */

import { ValidationFailedException } from '../errors/validation-failed.exception.js';

export type SortDirection = 'asc' | 'desc';

/** The lists one list endpoint allows. */
export interface SortFilterLists {
  readonly sorts: readonly string[];
  readonly filters: readonly string[];
}

/**
 * SortFilterWhitelist: assertSort, assertFilter. Input: only well-formed data, hostile text stays text.
 * In plain words: Give each list endpoint its allowed sort and filter names; call assert before the repository.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-02
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-02
 * @contract none
 * @ac       AC-US-PLT01-002-03
 * @owasp A03 AC-SEC-PLT-17
 * @dependencies none (framework only)
 */
export class SortFilterWhitelist {
  private static readonly WORD = /^[a-z][A-Za-z0-9_]{0,63}$/;
  private readonly sorts: ReadonlySet<string>;
  private readonly filters: ReadonlySet<string>;

  constructor(lists: SortFilterLists) {
    this.sorts = SortFilterWhitelist.freeze(lists.sorts);
    this.filters = SortFilterWhitelist.freeze(lists.filters);
  }

  /**
   * SortFilterWhitelist.assertSort: Sort or filter name not on the list is refused
   * In plain words: only a listed sort name (and asc or desc) comes back; anything else is the standard 422 naming the field `sort`.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-02
   * @contract none
   * @ac       AC-US-PLT01-002-03
   */
  assertSort(name: unknown, direction: unknown = 'asc'): { name: string; direction: SortDirection } {
    if (!SortFilterWhitelist.listed(this.sorts, name)) SortFilterWhitelist.refuse('sort', 'Not an allowed sort.');
    if (direction !== 'asc' && direction !== 'desc') SortFilterWhitelist.refuse('direction', 'Use asc or desc.');
    return { name: name as string, direction: direction as SortDirection };
  }

  /**
   * SortFilterWhitelist.assertFilter: assertFilter of SortFilterWhitelist.
   * In plain words: only a listed filter name comes back; anything else is the standard 422 naming the field `filter`.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-02
   * @contract none
   * @ac       AC-US-PLT01-002-03
   */
  assertFilter(name: unknown): string {
    if (!SortFilterWhitelist.listed(this.filters, name)) SortFilterWhitelist.refuse('filter', 'Not an allowed filter.');
    return name as string;
  }

  private static listed(set: ReadonlySet<string>, name: unknown): boolean {
    return typeof name === 'string' && set.has(name);
  }

  private static refuse(field: string, message: string): never {
    throw new ValidationFailedException([{ field, message }]);
  }

  private static freeze(names: readonly string[]): ReadonlySet<string> {
    for (const n of names) {
      if (!SortFilterWhitelist.WORD.test(n)) throw new Error(`SortFilterWhitelist: "${n}" is not a plain column word`);
    }
    return new Set(names);
  }
}
