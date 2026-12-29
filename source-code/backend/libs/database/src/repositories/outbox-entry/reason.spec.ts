/**
 * @file    reason.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @since   2026-12-30
 *
 * In plain words: a stored failure reason holds no mobile number, code or email address, and fits the column.
 */
import { describe, expect, it } from 'vitest';
import { maskedReason } from './reason.js';

describe('maskedReason (DEF-PLT-013)', () => {
  it('removes mobile numbers, codes and email addresses a provider may echo', () => {
    const out = maskedReason('ProviderError: could not send 482913 to 98765 43210 or a.person@example.test');
    expect(out).not.toMatch(/482913|98765|43210|a\.person|example\.test/);
    expect(out).toContain('ProviderError: could not send');
  });

  it('keeps short numbers such as a status code', () => {
    expect(maskedReason('HttpError: 503 from the provider')).toBe('HttpError: 503 from the provider');
  });

  it('cuts a long reason to the 500 of the column', () => {
    expect(maskedReason('x '.repeat(600))).toHaveLength(500);
  });
});
