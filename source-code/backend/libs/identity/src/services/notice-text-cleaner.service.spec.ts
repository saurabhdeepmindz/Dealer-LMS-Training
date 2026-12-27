/**
 * @file    notice-text-cleaner.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-07
 * @tc      TC-CUS01-002-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: consent text from the tenant with markup or script comes back as plain text; line breaks that belong to the text stay; the original string is never returned.
 */
import { describe, expect, it } from 'vitest';
import { NoticeTextCleaner } from './notice-text-cleaner.service.js';

const cleaner = new NoticeTextCleaner();

describe('NoticeTextCleaner.clean', () => {
  it('leaves plain text as it is, with its line breaks', () => {
    expect(cleaner.clean('We keep your learning record.\nWe never keep faces.')).toBe('We keep your learning record.\nWe never keep faces.');
  });

  it('S06 removes script blocks with their content, and style blocks', () => {
    expect(cleaner.clean('Hello <script>alert(1)</script>world')).toBe('Hello world');
    expect(cleaner.clean('A<style>body{display:none}</style>B')).toBe('AB');
    expect(cleaner.clean('x<SCRIPT src="http://evil">y</SCRIPT >z')).toBe('xz');
  });

  it('S06 removes tags and event attributes and keeps only the words', () => {
    expect(cleaner.clean('<b onclick="steal()">Bold</b> and <a href="javascript:x()">link</a>')).toBe('Bold and link');
    expect(cleaner.clean('<img src=x onerror=alert(1)>text')).toBe('text');
    expect(cleaner.clean('<!-- hidden --><p>Visible</p>')).toBe('Visible');
  });

  it('S06 does not let a split tag rebuild itself, and never leaves an angle bracket', () => {
    expect(cleaner.clean('<scr<script>ipt>alert(1)</scr</script>ipt>')).not.toMatch(/[<>]|script/i);
    expect(cleaner.clean('a < b > c')).toBe('a b c');
    expect(cleaner.clean('<<b>>x')).not.toMatch(/[<>]/);
  });

  it('an unclosed script block removes the rest', () => {
    expect(cleaner.clean('Safe <script>alert(1)')).toBe('Safe');
  });

  it('removes control characters, turns a tab into a space, and keeps one blank line at most', () => {
    expect(cleaner.clean('a\u0000b\u0007c\u202Ed')).toBe('abcd');
    expect(cleaner.clean('a\tb')).toBe('a b');
    expect(cleaner.clean('a\r\n\r\n\r\n\r\nb')).toBe('a\n\nb');
  });

  it('gives an empty string for a value that is not text', () => {
    for (const v of [undefined, null, 5, {}, []]) expect(cleaner.clean(v)).toBe('');
  });
});
