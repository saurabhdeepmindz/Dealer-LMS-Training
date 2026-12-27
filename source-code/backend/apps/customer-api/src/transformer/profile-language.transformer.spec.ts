/**
 * @file    profile-language.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-006
 * @subtask ST-CUS01-006-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the language saved; a name, a number, an id or a secret in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { ProfileLanguageTransformer } from './profile-language.transformer.js';
import type { SavedLanguage } from './profile-language.transformer.js';

describe('ProfileLanguageTransformer.toResponse', () => {
  it('answers 200 {data:{language}}', () => {
    expect(new ProfileLanguageTransformer().toResponse({ language: 'hi' })).toEqual({ data: { language: 'hi' } });
    expect(new ProfileLanguageTransformer().toResponse({ language: 'en' })).toEqual({ data: { language: 'en' } });
  });

  it('leaves out every other field of the input: ids, tenant, name, number, secrets', () => {
    const dirty = { language: 'hi', id: 'cu1', tenant_id: 't1', customer_code: 'C-0001', name_encrypted: 'k.iv.n', mobile_hash: 'h', token: 'secret-token', password: 'pw-1' } as unknown as SavedLanguage;
    const text = JSON.stringify(new ProfileLanguageTransformer().toResponse(dirty));
    expect(text).not.toMatch(/cu1|t1|C-0001|k\.iv|"h"|secret-token|pw-1/);
    expect(Object.keys(JSON.parse(text).data)).toEqual(['language']);
  });

  it('refuses a result that has no language of en or hi, so a stored value is never copied as it is', () => {
    const t = new ProfileLanguageTransformer();
    for (const bad of [undefined, {}, { language: '' }, { language: 'fr' }, { language: 7 }]) expect(() => t.toResponse(bad as never)).toThrow();
  });
});
