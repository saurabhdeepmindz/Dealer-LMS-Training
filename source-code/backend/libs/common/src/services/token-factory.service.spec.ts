/**
 * @file    token-factory.service.spec.ts
 * @module  Common
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-03
 * @tc      TC-PLT01-008-S01, TC-PLT01-008-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every token comes from the secure random source (at least 32 bytes); only a keyed hash is stored.
 */
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SecureRandom } from './secure-random.service.js';
import { TokenFactory } from './token-factory.service.js';

const KEY = Buffer.alloc(32, 3);
function keys(over: { key?: Buffer } = {}) {
  const asked: string[] = [];
  return { asked, async getKey(name: string) { asked.push(name); return over.key ?? KEY; } };
}

describe('TokenFactory.create', () => {
  it('returns a value of at least 32 random bytes and its stored form, which differ', async () => {
    const out = await new TokenFactory(new SecureRandom(), keys()).create();
    expect(Buffer.from(out.value, 'base64url').length).toBeGreaterThanOrEqual(32);
    expect(out.stored).not.toBe(out.value);
    expect(out.stored).not.toContain(out.value);
  });

  it('takes the value from SecureRandom.token (never Math.random)', async () => {
    const asked: number[] = [];
    const rnd = new SecureRandom({ bytes: (n) => { asked.push(n); return Buffer.alloc(n, 2); }, int: () => 0 });
    await new TokenFactory(rnd, keys()).create();
    expect(asked).toEqual([32]);
  });

  it('gives different values each time', async () => {
    const f = new TokenFactory(new SecureRandom(), keys());
    const seen = new Set<string>();
    for (let i = 0; i < 200; i += 1) seen.add((await f.create()).value);
    expect(seen.size).toBe(200);
  });

  it('refuses a length below 32 bytes', async () => {
    await expect(new TokenFactory(new SecureRandom(), keys()).create(16)).rejects.toThrow(/32/);
  });
});

describe('TokenFactory.hashForStore', () => {
  it('is a keyed hash (HMAC-SHA256, hex) with the key named token-hash from the key service', async () => {
    const k = keys();
    const out = await new TokenFactory(new SecureRandom(), k).hashForStore('abc');
    expect(out).toBe(createHmac('sha256', KEY).update('abc').digest('hex'));
    expect(k.asked).toEqual(['token-hash']);
  });

  it('is the same for the same value (so a presented value can be looked up) and differs for another', async () => {
    const f = new TokenFactory(new SecureRandom(), keys());
    expect(await f.hashForStore('a')).toBe(await f.hashForStore('a'));
    expect(await f.hashForStore('a')).not.toBe(await f.hashForStore('b'));
  });

  it('differs when the key differs', async () => {
    const a = await new TokenFactory(new SecureRandom(), keys()).hashForStore('x');
    const b = await new TokenFactory(new SecureRandom(), keys({ key: Buffer.alloc(32, 4) })).hashForStore('x');
    expect(a).not.toBe(b);
  });

  it('refuses an empty or non-text value, and a key shorter than 32 bytes', async () => {
    const f = new TokenFactory(new SecureRandom(), keys());
    for (const bad of ['', 3 as unknown as string]) await expect(f.hashForStore(bad)).rejects.toThrow();
    await expect(new TokenFactory(new SecureRandom(), keys({ key: Buffer.alloc(8) })).hashForStore('x')).rejects.toThrow();
  });
});
