/**
 * @file    one-time-code-hasher.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-05
 * @tc      TC-CUS01-004-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the code is stored only as a keyed hash over the code and the record id, compared in constant time, and the code and the hash never come out in an error or a log.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner } from '@libs/common';
import { ONE_TIME_CODE_KEY, OneTimeCodeHasher } from './one-time-code-hasher.service.js';

const hasher = (seed = 7, asked: string[] = []) => new OneTimeCodeHasher(new HmacSigner({ async getKey(name: string) { asked.push(name); return Buffer.alloc(32, seed); } }));

describe('OneTimeCodeHasher.hash', () => {
  it('S02 gives a 64 character keyed hash that does not hold the code', async () => {
    const h = await hasher().hash('482915', 'rec-1');
    expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(h).not.toContain('482915');
  });

  it('gives the same hash for the same code and record, and another for another record, code or key', async () => {
    const base = await hasher().hash('482915', 'rec-1');
    expect(await hasher().hash('482915', 'rec-1')).toBe(base);
    expect(await hasher().hash('482915', 'rec-2')).not.toBe(base);
    expect(await hasher().hash('482916', 'rec-1')).not.toBe(base);
    expect(await hasher(8).hash('482915', 'rec-1')).not.toBe(base);
  });

  it('asks the key service for the code key by name and holds no key itself', async () => {
    const asked: string[] = [];
    await hasher(7, asked).hash('482915', 'rec-1');
    expect(asked).toEqual([ONE_TIME_CODE_KEY]);
  });

  it('refuses a code that is not 4 to 8 digits and a record id that is not usable, without repeating them', async () => {
    for (const bad of ['', '123', '123456789', 'abcdef', '12 345', 123456 as never, undefined as never]) {
      const err = (await hasher().hash(bad, 'rec-1').catch((e: unknown) => e)) as Error;
      expect(err.message).toBe('OneTimeCodeHasher: the code must be 4 to 8 digits');
    }
    for (const bad of ['', 'a b', 'x'.repeat(65), undefined as never]) await expect(hasher().hash('482915', bad)).rejects.toThrow(/record id/);
  });
});

describe('OneTimeCodeHasher.matches', () => {
  it('is true for the code that was hashed and false for any other', async () => {
    const h = hasher();
    const stored = await h.hash('482915', 'rec-1');
    expect(await h.matches('482915', 'rec-1', stored)).toBe(true);
    expect(await h.matches('482916', 'rec-1', stored)).toBe(false);
    expect(await h.matches('482915', 'rec-2', stored)).toBe(false);
  });

  it('is false, not an error, for a typed value that is not a code, and for a stored hash that is not a hash', async () => {
    const h = hasher();
    const stored = await h.hash('482915', 'rec-1');
    for (const typed of ['', '12', 'abcdef', '4829150000', undefined, null, 482915, {}]) expect(await h.matches(typed, 'rec-1', stored)).toBe(false);
    for (const bad of ['', 'nothex', 'z'.repeat(64), stored.slice(1), stored.toUpperCase()]) expect(await h.matches('482915', 'rec-1', bad)).toBe(false);
    expect(await h.matches('482915', '', stored)).toBe(false);
  });

  it('is false when the key is not the one that made the hash', async () => {
    const stored = await hasher(7).hash('482915', 'rec-1');
    expect(await hasher(9).matches('482915', 'rec-1', stored)).toBe(false);
  });

  it('is false when the key service fails, and says nothing about the code', async () => {
    const broken = new OneTimeCodeHasher(new HmacSigner({ async getKey() { throw new Error('key service down'); } }));
    expect(await broken.matches('482915', 'rec-1', 'a'.repeat(64))).toBe(false);
  });

  it('never writes the code or the hash to the console', async () => {
    const seen: string[] = [];
    const orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
    for (const k of ['log', 'warn', 'error', 'info'] as const) console[k] = (...a: unknown[]) => { seen.push(a.join(' ')); };
    try {
      const h = hasher();
      const stored = await h.hash('482915', 'rec-1');
      await h.matches('482915', 'rec-1', stored);
      await h.matches('000000', 'rec-1', stored);
    } finally {
      Object.assign(console, orig);
    }
    expect(seen).toEqual([]);
  });
});
