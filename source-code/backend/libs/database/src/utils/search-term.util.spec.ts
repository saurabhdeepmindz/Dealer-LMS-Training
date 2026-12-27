/**
 * @file    search-term.util.spec.ts
 * @module  Database
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-05
 * @tc      TC-PLT01-002-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a search text becomes a LIKE pattern in which quotes, comment marks and statement separators are plain letters
 * and the pattern characters (percent, underscore, backslash) lose their meaning; the text is only ever a bound value.
 */
import { describe, expect, it } from 'vitest';
import { SearchTerm } from './search-term.util.js';

const term = new SearchTerm();

/** A tiny LIKE matcher with the ESCAPE rule of the pattern, to prove what the pattern means. */
const likes = (pattern: string, value: string): boolean => {
  let re = '^';
  for (let i = 0; i < pattern.length; i += 1) {
    const ch = pattern[i] as string;
    if (ch === '\\') { re += (pattern[i + 1] ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); i += 1; }
    else if (ch === '%') re += '[\\s\\S]*';
    else if (ch === '_') re += '[\\s\\S]';
    else re += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`${re}$`).test(value);
};

describe('SearchTerm', () => {
  it('wraps a plain word so it matches anywhere in the value', () => {
    expect(term.toLikePattern('asha')).toBe('%asha%');
    expect(term.toLikePattern('asha', 'prefix')).toBe('asha%');
    expect(term.toLikePattern('asha', 'exact')).toBe('asha');
  });

  it('keeps quotes, comment marks and separators as plain letters', () => {
    const hostile = "x' OR '1'='1'; DROP TABLE users; -- /* c */";
    const p = term.toLikePattern(hostile);
    expect(p).toBe(`%${hostile}%`);
    expect(likes(p, `row ${hostile} end`)).toBe(true);
    expect(likes(p, 'x')).toBe(false);
  });

  it('makes the pattern characters plain: a percent sign, an underscore and a backslash match only themselves', () => {
    expect(term.toLikePattern('100%')).toBe('%100\\%%');
    expect(term.toLikePattern('a_b')).toBe('%a\\_b%');
    expect(term.toLikePattern('a\\b')).toBe('%a\\\\b%');
    expect(likes(term.toLikePattern('100%'), 'sale 100% off')).toBe(true);
    expect(likes(term.toLikePattern('100%'), 'sale 1000 off')).toBe(false);
    expect(likes(term.toLikePattern('a_b', 'exact'), 'axb')).toBe(false);
    expect(likes(term.toLikePattern('%', 'exact'), 'anything')).toBe(false);
  });

  it('a lone percent sign does not match everything', () => {
    expect(likes(term.toLikePattern('%'), 'no sign here')).toBe(false);
  });

  it('removes control characters and line breaks, and trims the ends', () => {
    expect(term.toLikePattern('  as\r\nha\u0000  ')).toBe('%asha%');
  });

  it('cuts a very long term at 100 characters', () => {
    expect(term.toLikePattern('a'.repeat(500))).toBe(`%${'a'.repeat(100)}%`);
  });

  it('turns an empty or non-text term into a pattern that matches everything on contains and nothing on exact', () => {
    expect(term.toLikePattern('   ')).toBe('%');
    expect(term.toLikePattern(undefined)).toBe('%');
    expect(term.toLikePattern(42 as never)).toBe('%');
    expect(term.toLikePattern('', 'exact')).toBe('');
  });

  it('refuses a mode that is not contains, prefix or exact', () => {
    expect(() => term.toLikePattern('a', 'regex' as never)).toThrow();
  });

  it('gives the clause text a query must carry next to the bound value', () => {
    expect(SearchTerm.ESCAPE_CLAUSE).toBe("ESCAPE '\\'");
  });
});
