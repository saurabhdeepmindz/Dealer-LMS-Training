/**
 * @file    registration.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the fields of the contract, and a secret or personal field in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { RegistrationTransformer } from './registration.transformer.js';

describe('RegistrationTransformer.toResponse', () => {
  it('answers registrationId and alreadyRegistered inside the data envelope', () => {
    expect(new RegistrationTransformer().toResponse({ registrationId: 'a.b.c', alreadyRegistered: false })).toEqual({ data: { registrationId: 'a.b.c', alreadyRegistered: false } });
    expect(new RegistrationTransformer().toResponse({ registrationId: 'a.b.c', alreadyRegistered: true }).data.alreadyRegistered).toBe(true);
  });

  it('never lets a secret or personal field in the input come out', () => {
    const dirty = { registrationId: 'a.b.c', alreadyRegistered: false, name: 'Asha Verma', mobile: '9876543210', name_encrypted: 'k1.a.b', mobile_hash: 'mh', handle_hash: 'hh', tenant_id: 't1', tenantId: 't1', dealer_id: 'd1', customer_id: 'cu1', password: 'p', token: 'x' };
    const out = new RegistrationTransformer().toResponse(dirty as never);
    expect(Object.keys(out)).toEqual(['data']);
    expect(Object.keys(out.data)).toEqual(['registrationId', 'alreadyRegistered']);
    expect(JSON.stringify(out)).not.toMatch(/Asha|9876543210|k1\.a|mh|hh|t1|d1|cu1|password/);
  });

  it('says false for a flag that is not exactly true, and refuses a result with no registration id', () => {
    expect(new RegistrationTransformer().toResponse({ registrationId: 'x', alreadyRegistered: 'yes' as never }).data.alreadyRegistered).toBe(false);
    for (const bad of [undefined, null, {}, { registrationId: '' }, { registrationId: 5 }]) expect(() => new RegistrationTransformer().toResponse(bad as never)).toThrow(/registration id/);
  });
});
