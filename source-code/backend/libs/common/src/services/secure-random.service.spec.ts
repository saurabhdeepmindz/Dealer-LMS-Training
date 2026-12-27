/**
 * @file    secure-random.service.spec.ts
 * @module  Common
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-01
 * @tc      TC-PLT01-008-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every token, session value, reset link and one-time value comes from the platform's secure random source
 * and is long enough to be guessed only by chance.
 */
import { describe, expect, it } from 'vitest';
import { SecureRandom } from './secure-random.service.js';

const random = new SecureRandom();

describe('SecureRandom.bytes', () => {
  it('returns the number of bytes asked for', () => {
    expect(random.bytes(16)).toHaveLength(16);
    expect(random.bytes(1)).toHaveLength(1);
  });

  it('gives different bytes each time (no repeat in 1000 draws of 16 bytes)', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i += 1) seen.add(random.bytes(16).toString('hex'));
    expect(seen.size).toBe(1000);
  });

  it('refuses a length that is not a whole number from 1 to 1024', () => {
    for (const n of [0, -1, 1.5, 1025, Number.NaN, '8' as unknown as number]) expect(() => random.bytes(n)).toThrow();
  });

  it('takes its bytes from the operating-system source it is given (not from Math.random)', () => {
    const calls: number[] = [];
    const fake = new SecureRandom({ bytes: (n) => { calls.push(n); return Buffer.alloc(n, 7); }, int: () => 0 });
    expect([...fake.bytes(4)]).toEqual([7, 7, 7, 7]);
    expect(calls).toEqual([4]);
  });
});

describe('SecureRandom.token', () => {
  it('is at least 32 bytes by default and written in URL-safe text', () => {
    const t = random.token();
    expect(t).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(Buffer.from(t, 'base64url')).toHaveLength(32);
  });

  it('can be longer, never shorter than 32 bytes', () => {
    expect(Buffer.from(random.token(48), 'base64url')).toHaveLength(48);
    expect(() => random.token(31)).toThrow();
    expect(() => random.token(0)).toThrow();
  });

  it('is different every time', () => {
    expect(random.token()).not.toBe(random.token());
  });
});

describe('SecureRandom.digits', () => {
  it('returns the digits asked for, as text with leading zeros kept', () => {
    expect(random.digits(6)).toMatch(/^\d{6}$/);
    const fake = new SecureRandom({ bytes: (n) => Buffer.alloc(n), int: () => 0 });
    expect(fake.digits(6)).toBe('000000');
  });

  it('uses the secure integer source for each digit, from 0 up to 10 (not including)', () => {
    const asked: [number, number][] = [];
    const fake = new SecureRandom({ bytes: (n) => Buffer.alloc(n), int: (min, max) => { asked.push([min, max]); return 3; } });
    expect(fake.digits(6)).toBe('333333');
    expect(asked).toEqual(Array.from({ length: 6 }, () => [0, 10]));
  });

  it('refuses fewer than 6 digits (too easy to guess) and more than 12', () => {
    expect(() => random.digits(5)).toThrow();
    expect(() => random.digits(13)).toThrow();
    expect(() => random.digits(6.5)).toThrow();
  });

  it('spreads over all ten digits', () => {
    // 480 draws: the chance that one of the ten digits never appears is about 1e-21 (48 draws missed one in about 1 run in 16).
    const seen = new Set(Array.from({ length: 40 }, () => random.digits(12)).join(''));
    expect(seen.size).toBe(10);
  });
});
