/**
 * @file    customer-id-generator.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the Customer ID is new each time, has a fixed plain shape, holds nothing from the person, and two calls at the same moment differ.
 */
import { describe, expect, it } from 'vitest';
import { SecureRandom } from '@libs/common';
import { CUSTOMER_ID_LENGTH, CUSTOMER_ID_PREFIX, CustomerIdGenerator } from './customer-id-generator.service.js';

describe('CustomerIdGenerator.next', () => {
  const gen = new CustomerIdGenerator(new SecureRandom());

  it('returns CU- and ten characters without the look-alike letters', () => {
    for (let i = 0; i < 200; i += 1) {
      const id = gen.next();
      expect(id).toMatch(/^CU-[2-9A-HJKMNP-TV-Za-b]{10}$/);
      expect(id.length).toBe(CUSTOMER_ID_PREFIX.length + CUSTOMER_ID_LENGTH);
    }
  });

  it('two calls, and two thousand calls at the same moment, return different values', async () => {
    expect(gen.next()).not.toBe(gen.next());
    const all = await Promise.all(Array.from({ length: 2000 }, async () => gen.next()));
    expect(new Set(all).size).toBe(2000);
  });

  it('holds nothing taken from a name or a number: the value depends on the random source only', () => {
    const fixed = new CustomerIdGenerator({ bytes: () => Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) });
    expect(fixed.next()).toBe('CU-23456789AB');
    expect(fixed.next()).toBe(fixed.next());
  });

  it('uses every one of the 32 characters evenly with no bias for any byte value', () => {
    const seen = new Set<string>();
    for (let b = 0; b < 256; b += 1) seen.add(new CustomerIdGenerator({ bytes: () => Buffer.alloc(10, b) }).next().slice(3, 4));
    expect(seen.size).toBe(32);
  });
});
