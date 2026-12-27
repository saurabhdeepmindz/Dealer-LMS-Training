/**
 * @file    mobile-lookup-hasher.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the lookup hash is keyed, the same inside one tenant, different between tenants and keys, never holds the number and refuses anything that is not ten digits.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner } from '@libs/common';
import { MOBILE_LOOKUP_KEY, MobileLookupHasher } from './mobile-lookup-hasher.service.js';

const hasherWith = (seed = 6, asked: string[] = []) => new MobileLookupHasher(new HmacSigner({ async getKey(name: string) { asked.push(name); return Buffer.alloc(32, seed); } }));

describe('MobileLookupHasher.hash', () => {
  it('gives a 64 character hash that does not contain the number', async () => {
    const h = await hasherWith().hash('t1', '9876543210');
    expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(h).not.toContain('9876543210');
  });

  it('gives the same hash for the same number in one tenant, so a kiosk and a phone find the same customer', async () => {
    expect(await hasherWith().hash('t1', '9876543210')).toBe(await hasherWith().hash('t1', '9876543210'));
  });

  it('gives another hash for another number, another tenant or another key', async () => {
    const base = await hasherWith().hash('t1', '9876543210');
    expect(await hasherWith().hash('t1', '9876543211')).not.toBe(base);
    expect(await hasherWith().hash('t2', '9876543210')).not.toBe(base);
    expect(await hasherWith(7).hash('t1', '9876543210')).not.toBe(base);
  });

  it('asks the key service for the lookup key by name and holds no key itself', async () => {
    const asked: string[] = [];
    await hasherWith(6, asked).hash('t1', '9876543210');
    expect(asked).toEqual([MOBILE_LOOKUP_KEY]);
  });

  it('refuses a number that is not ten digits, a missing tenant and a value that is not text', async () => {
    const h = hasherWith();
    for (const bad of ['', '987654321', '98765432101', '+9876543210', '98765 43210', 9876543210 as never, undefined as never]) await expect(h.hash('t1', bad)).rejects.toThrow(/ten digits/);
    for (const bad of ['', 'a b', undefined as never, 'x'.repeat(65)]) await expect(h.hash(bad, '9876543210')).rejects.toThrow(/tenant/);
  });

  it('fails when the key is too short, and the message holds no number', async () => {
    const weak = new MobileLookupHasher(new HmacSigner({ async getKey() { return Buffer.alloc(8, 1); } }));
    const err = (await weak.hash('t1', '9876543210').catch((e: unknown) => e)) as Error;
    expect(err.message).toMatch(/too short/);
    expect(err.message).not.toContain('9876543210');
  });
});
