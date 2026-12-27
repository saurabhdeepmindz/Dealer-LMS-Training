/**
 * @file    customer-session.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the six fields of the contract, and a secret or personal field in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { CustomerSessionTransformer } from './customer-session.transformer.js';

const good = { customerId: 'CU-7KQ2M9XA4B', name: 'Asha Verma', language: 'en', idleSeconds: 900, noticeSeconds: 60, returning: false };

describe('CustomerSessionTransformer.toResponse', () => {
  it('answers the six fields inside the data envelope', () => {
    expect(new CustomerSessionTransformer().toResponse(good)).toEqual({ data: good });
    expect(new CustomerSessionTransformer().toResponse({ ...good, returning: true }).data.returning).toBe(true);
  });

  it('never lets a secret or personal field in the input come out', () => {
    const dirty = { ...good, mobile: '9876543210', mobile_hash: 'mh', mobile_encrypted: 'k1.a.b', name_encrypted: 'k1.c.d', tenantId: 't1', tenant_id: 't1', accessToken: 'at', refreshValue: 'rv', refresh_hash: 'rh', sessionId: 's1', code: '482915', code_hash: 'ch', password: 'p' };
    const out = new CustomerSessionTransformer().toResponse(dirty);
    expect(Object.keys(out)).toEqual(['data']);
    expect(Object.keys(out.data)).toEqual(['customerId', 'name', 'language', 'idleSeconds', 'noticeSeconds', 'returning']);
    expect(JSON.stringify(out)).not.toMatch(/9876543210|mh|k1\.|t1|at"|rv|rh|s1|482915|ch"|password/);
  });

  it('says false for a flag that is not exactly true, and refuses an answer with a missing field', () => {
    expect(new CustomerSessionTransformer().toResponse({ ...good, returning: 'yes' as never }).data.returning).toBe(false);
    for (const bad of [undefined, null, {}, { ...good, customerId: '' }, { ...good, name: undefined }, { ...good, language: 5 }]) expect(() => new CustomerSessionTransformer().toResponse(bad as never)).toThrow(/missing/);
    for (const bad of [{ ...good, idleSeconds: '900' }, { ...good, noticeSeconds: undefined }]) expect(() => new CustomerSessionTransformer().toResponse(bad as never)).toThrow(/seconds/);
  });
});
