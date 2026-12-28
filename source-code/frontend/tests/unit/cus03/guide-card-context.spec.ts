/**
 * @file    guide-card-context.spec.ts
 * @module  Frontend
 * @story   US-CUS03-012
 * @subtask ST-CUS03-012-FE-02
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: what the platform passes to the guide card is the first name as plain text, the language, the tip text and "subtitles on", and nothing else: no mobile number, no full name, no token.
 */
import { GuideCardContext, GUIDE_CARD_FIELDS, type GuideCardInput } from '@/lib/guide-card/guide-card-context';

const base: GuideCardInput = { name: 'Amit Kumar', language: 'en', text: "Welcome, Amit! Let's start." };

describe('GuideCardContext.build', () => {
  it('passes the first name, the language and the text, and says subtitles are on', () => {
    expect(new GuideCardContext().build(base)).toEqual({ firstName: 'Amit', language: 'en', text: "Welcome, Amit! Let's start.", subtitles: true });
  });
  it('passes only the fields of the list and no other', () => {
    const out = new GuideCardContext().build({ ...base, mobile: '9876543210', token: 'x', surname: 'Kumar' } as unknown as GuideCardInput);
    expect(Object.keys(out).sort()).toEqual([...GUIDE_CARD_FIELDS].sort());
  });
  it('keeps the first name as plain text: markup stays characters, control characters and direction marks are removed', () => {
    const out = new GuideCardContext().build({ ...base, name: '<img src=x onerror=alert(1)> Kumar' });
    expect(out.firstName).toBe('<img');
    const odd = new GuideCardContext().build({ ...base, name: 'A\u202Emit\u0007' });
    expect(odd.firstName).toBe('Amit');
  });
  it('gives an empty first name, not "Guest", when there is no name', () => {
    for (const name of [undefined, '', '   ', null]) expect(new GuideCardContext().build({ ...base, name: name as string | undefined }).firstName).toBe('');
  });
  it('never passes a number that looks like a mobile number as a name', () => {
    expect(new GuideCardContext().build({ ...base, name: '9876543210' }).firstName).toBe('');
    expect(new GuideCardContext().build({ ...base, name: '+91 98765 43210' }).firstName).toBe('');
  });
  it('cuts a very long first name and a very long text', () => {
    const out = new GuideCardContext().build({ ...base, name: 'A'.repeat(200), text: 'x'.repeat(5000) });
    expect(out.firstName.length).toBeLessThanOrEqual(40);
    expect(out.text.length).toBeLessThanOrEqual(600);
  });
  it('takes the language as en or hi and falls back to en for anything else', () => {
    expect(new GuideCardContext().build({ ...base, language: 'hi' }).language).toBe('hi');
    expect(new GuideCardContext().build({ ...base, language: 'fr' as 'en' }).language).toBe('en');
  });
  it('always has subtitles on, even when the caller asks for them off', () => {
    expect(new GuideCardContext().build({ ...base, subtitles: false } as unknown as GuideCardInput).subtitles).toBe(true);
  });
  it('gives an empty text when the text is missing or not text', () => {
    expect(new GuideCardContext().build({ ...base, text: undefined as unknown as string }).text).toBe('');
    expect(new GuideCardContext().build({ ...base, text: 5 as unknown as string }).text).toBe('');
  });
  it('gives a frozen answer so the card cannot change what the platform passed', () => {
    expect(Object.isFrozen(new GuideCardContext().build(base))).toBe(true);
  });
});
