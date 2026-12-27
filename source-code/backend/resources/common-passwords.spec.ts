/**
 * @file    common-passwords.spec.ts
 * @module  Resources
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-14
 * @tc      TC-PLT01-009-S04
 * @ac      AC-US-PLT01-009-04
 * @owasp   A07 AC-SEC-PLT-44
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the common-password file is a plain text list, one password per line, without repeats or blanks, that the
 * BreachedPasswordList reads; it holds the passwords people choose most.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BreachedPasswordList } from '@libs/identity';

const file = readFileSync(resolve(import.meta.dirname, 'common-passwords.txt'), 'utf8');
const entries = file.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#'));

describe('resources/common-passwords.txt', () => {
  it('has at least a hundred entries', () => {
    expect(entries.length).toBeGreaterThanOrEqual(100);
  });

  it('has no repeated entry and no entry with a letter in upper case', () => {
    expect(new Set(entries).size).toBe(entries.length);
    for (const e of entries) expect(e).toBe(e.toLowerCase());
  });

  it('holds no line with spaces or tabs inside (one password per line)', () => {
    for (const e of entries) expect(e).not.toMatch(/\s/);
  });

  it('has its header: status built and the control tag', () => {
    expect(file).toMatch(/# @status\s+built/);
    expect(file).toMatch(/# @owasp\s+A07 AC-SEC-PLT-44/);
    expect(file).not.toMatch(/TODO/);
  });

  it('is read by BreachedPasswordList: the usual choices are found, in any letter case, and a long unlisted phrase is not', () => {
    const list = BreachedPasswordList.fromText(file);
    expect(list.size).toBe(entries.length);
    for (const pw of ['password', 'Password1234', '123456', 'QWERTY123', 'letmein', 'Welcome1', 'admin@123']) expect(list.contains(pw)).toBe(true);
    expect(list.contains('a-long-unlisted-phrase-7421')).toBe(false);
  });
});
