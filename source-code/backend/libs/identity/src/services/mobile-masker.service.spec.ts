/**
 * @file    mobile-masker.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the number is shown as +91, the first two digits, XXXX and the last four, and anything that is not ten digits is refused.
 */
import { describe, expect, it } from 'vitest';
import { MobileMasker } from './mobile-masker.service.js';

describe('MobileMasker.forDisplay', () => {
  it('shows +91, the first two digits, XXXX and the last four digits', () => {
    expect(new MobileMasker().forDisplay('9848214821')).toBe('+91 98XXXX4821');
    expect(new MobileMasker().forDisplay('9876543210')).toBe('+91 98XXXX3210');
  });

  it('shows no digit of the middle of the number', () => {
    const shown = new MobileMasker().forDisplay('9812345678');
    expect(shown).toBe('+91 98XXXX5678');
    expect(shown).not.toContain('1234');
    expect(shown.replace(/\D/g, '').length).toBe(2 + 4 + 2);
  });

  it('refuses a number that is not exactly ten digits, and a value that is not text', () => {
    for (const bad of ['', '987654321', '98765432101', '+919876543210', '98765 43210', 'abcdefghij', 9876543210 as never, undefined as never, null as never]) {
      expect(() => new MobileMasker().forDisplay(bad)).toThrow('MobileMasker: the number must be the ten digits');
    }
  });

  it('does not repeat a refused value in the message', () => {
    expect(() => new MobileMasker().forDisplay('12345')).toThrow(/^((?!12345).)*$/);
  });
});
