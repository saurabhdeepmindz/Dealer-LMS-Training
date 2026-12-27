/**
 * @file    sms-template.service.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the text is chosen by language, holds the programme name, the six digits and the life in minutes, and bad inputs are refused.
 */
import { describe, expect, it } from 'vitest';
import { SmsTemplate } from './sms-template.service.js';

const input = { language: 'en', programmeName: 'Dealer Academy', code: '482915', lifeMinutes: 5 };

describe('SmsTemplate.render', () => {
  const t = new SmsTemplate();

  it('fills the programme name, the six digits and the life in minutes in English', () => {
    expect(t.render(input)).toBe('Dealer Academy: your code is 482915. It works for 5 minutes. Do not share it with anyone.');
  });

  it('chooses the Hindi text for hi', () => {
    const text = t.render({ ...input, language: 'hi' });
    expect(text).toBe('Dealer Academy: आपका कोड 482915 है। यह 5 मिनट तक चलेगा। इसे किसी को न बताएं।');
  });

  it('gives English for a language that is missing or not on the list', () => {
    for (const language of [undefined, '', 'fr', 'EN', 5 as never]) expect(t.render({ ...input, language })).toBe(t.render(input));
  });

  it('returns plain text with no leftover marker and nothing but the three values', () => {
    for (const language of ['en', 'hi']) {
      const text = t.render({ ...input, language });
      expect(text).not.toMatch(/[{}<>]/);
      expect(text).toContain('482915');
      expect(text).toContain('Dealer Academy');
    }
  });

  it('refuses a code that is not 4 to 8 digits without repeating it', () => {
    for (const code of ['', '123', '123456789', 'abc123', '12 345', undefined as never, 482915 as never]) expect(() => t.render({ ...input, code })).toThrow(/code must be/);
    try { t.render({ ...input, code: '12ab56' }); } catch (e) { expect(String(e)).not.toContain('12ab56'); }
  });

  it('refuses a programme name that is empty, long, or holds markers, brackets or control characters', () => {
    for (const programmeName of ['', '   ', 'x'.repeat(61), '<b>Academy</b>', '{code}', 'Name\u0000', 'Name\n', undefined as never]) expect(() => t.render({ ...input, programmeName })).toThrow(/programme name/);
  });

  it('refuses a life that is not a whole number of minutes from 1 to 60', () => {
    for (const lifeMinutes of [0, 61, 1.5, -1, Number.NaN, '5' as never]) expect(() => t.render({ ...input, lifeMinutes })).toThrow(/life/);
  });

  it('a value cannot inject another marker: the programme name is filled once and not read again', () => {
    expect(() => t.render({ ...input, programmeName: '{minutes}' })).toThrow();
    expect(t.render({ ...input, programmeName: "Asha's $& Academy" })).toContain("Asha's $& Academy:");
  });
});
