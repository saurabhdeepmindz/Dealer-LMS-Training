/**
 * @file    code-request.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the fields of the contract, and a secret or personal field in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { CodeRequestTransformer } from './code-request.transformer.js';

describe('CodeRequestTransformer.toResponse', () => {
  it('answers resendAfterSeconds and maskedMobile inside the data envelope', () => {
    expect(new CodeRequestTransformer().toResponse({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' })).toEqual({ data: { resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' } });
  });

  it('never lets a secret or personal field in the input come out', () => {
    const dirty = { resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821', code: '123456', code_hash: 'ch', mobile: '9876543210', mobile_hash: 'mh', name: 'Asha Verma', tenantId: 't1', tenant_id: 't1', registrationId: 'a.b.c' };
    const out = new CodeRequestTransformer().toResponse(dirty);
    expect(Object.keys(out)).toEqual(['data']);
    expect(Object.keys(out.data)).toEqual(['resendAfterSeconds', 'maskedMobile']);
    expect(JSON.stringify(out)).not.toMatch(/123456|ch"|9876543210|mh|Asha|t1|a\.b\.c/);
  });

  it('refuses a missing wait, and a number that is not masked', () => {
    const t = new CodeRequestTransformer();
    for (const bad of [undefined, null, {}, { resendAfterSeconds: -1, maskedMobile: '+91 98XXXX4821' }, { resendAfterSeconds: '30', maskedMobile: '+91 98XXXX4821' }]) expect(() => t.toResponse(bad as never)).toThrow(/wait/);
    for (const m of ['9876543210', '+91 9876543210', '', undefined]) expect(() => t.toResponse({ resendAfterSeconds: 30, maskedMobile: m as never })).toThrow(/masked/);
  });
});
