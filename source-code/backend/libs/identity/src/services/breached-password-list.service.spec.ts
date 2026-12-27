/**
 * @file    breached-password-list.service.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-05
 * @tc      TC-PLT01-009-S04
 * @ac      AC-US-PLT01-009-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the list of common and breached passwords answers yes for a listed password whatever its letter case, and ignores
 * comment lines and blanks when it is read from text.
 */
import { describe, expect, it } from 'vitest';
import { BreachedPasswordList } from './breached-password-list.service.js';

describe('BreachedPasswordList.contains', () => {
  const list = new BreachedPasswordList(['password', 'Qwerty123', '12345678']);

  it('says yes for a listed password and no for another', () => {
    expect(list.contains('password')).toBe(true);
    expect(list.contains('a-long-unlisted-phrase-7421')).toBe(false);
  });

  it('ignores the letter case of the candidate and of the entry', () => {
    expect(list.contains('PASSWORD')).toBe(true);
    expect(list.contains('qwerty123')).toBe(true);
    expect(list.contains('QWERTY123')).toBe(true);
  });

  it('does not match part of a listed password, or a password with a changed end', () => {
    expect(list.contains('passwordx')).toBe(false);
    expect(list.contains('passwor')).toBe(false);
  });

  it('says no (and does not throw) for an empty or non-text candidate', () => {
    expect(list.contains('')).toBe(false);
    expect(list.contains(undefined as unknown as string)).toBe(false);
    expect(list.contains(42 as unknown as string)).toBe(false);
  });
});

describe('BreachedPasswordList.fromText', () => {
  it('reads one password per line and skips comment lines and blank lines', () => {
    const list = BreachedPasswordList.fromText('# a comment\n\nletmein\r\n  Welcome1  \n#another\n');
    expect(list.size).toBe(2);
    expect(list.contains('letmein')).toBe(true);
    expect(list.contains('welcome1')).toBe(true);
    expect(list.contains('# a comment')).toBe(false);
  });

  it('keeps a list of one entry usable, and an empty text gives an empty list', () => {
    expect(BreachedPasswordList.fromText('x').size).toBe(1);
    expect(BreachedPasswordList.fromText('').size).toBe(0);
  });
});
