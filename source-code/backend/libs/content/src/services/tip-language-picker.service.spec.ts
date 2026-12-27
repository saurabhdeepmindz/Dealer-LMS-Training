/**
 * @file    tip-language-picker.service.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: TipLanguagePicker chooses the text of a tip in the customer's language; when that language has no text it falls back to the tenant's default language, and when that has none either it uses any language that has a text, so a customer is never blocked and never given an empty text.
 */
import { describe, expect, it } from 'vitest';
import { TipLanguagePicker } from './tip-language-picker.service.js';

const picker = new TipLanguagePicker();

describe('TipLanguagePicker.pick', () => {
  it('gives the text in the customer language and says which language it used', () => {
    expect(picker.pick({ en: 'Check the brakes.', hi: 'Brake jaanchein.' }, 'hi', 'en')).toEqual({ text: 'Brake jaanchein.', usedLanguage: 'hi' });
  });

  it('falls back to the tenant default language when the customer language has no text', () => {
    expect(picker.pick({ en: 'Check the brakes.' }, 'hi', 'en')).toEqual({ text: 'Check the brakes.', usedLanguage: 'en' });
  });

  it('counts an empty or blank text as missing', () => {
    expect(picker.pick({ en: 'Check the brakes.', hi: '   ' }, 'hi', 'en').usedLanguage).toBe('en');
    expect(picker.pick({ en: 'Check the brakes.', hi: '' }, 'hi', 'en').usedLanguage).toBe('en');
  });

  it('uses any other language that has a text when neither the customer language nor the default has one, the same one every time', () => {
    const texts = { ta: 'Tamil text', hi: 'Hindi text' };
    expect(picker.pick(texts, 'en', 'en')).toEqual({ text: 'Hindi text', usedLanguage: 'hi' });
    expect(picker.pick(texts, 'en', 'en')).toEqual(picker.pick({ hi: 'Hindi text', ta: 'Tamil text' }, 'en', 'en'));
  });

  it('never returns an empty text: it refuses when no language has one', () => {
    expect(() => picker.pick({}, 'hi', 'en')).toThrow(/no language has a text/);
    expect(() => picker.pick({ en: ' ', hi: '' }, 'hi', 'en')).toThrow(/no language has a text/);
  });

  it('refuses a text list that is not a list of texts and a language that is not a language code', () => {
    expect(() => picker.pick(null as never, 'hi', 'en')).toThrow(/texts/);
    expect(() => picker.pick({ en: 5 } as never, 'hi', 'en')).toThrow(/texts/);
    expect(() => picker.pick({ en: 'x' }, 'Hindi!', 'en')).toThrow(/language/);
    expect(() => picker.pick({ en: 'x' }, 'hi', '')).toThrow(/language/);
  });
});
