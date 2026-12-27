/**
 * @file    use-text.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-11
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a screen asks for a text by its key and gets it in the chosen language; a missing Hindi text falls back to English;
 * a missing key is reported once and never shows personal data.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageStore } from '@/store/language.store';
import { makeText, setMissingReporter, splitSlot, translate, useText } from '@/lib/use-text';
import { authTextEn } from '@/resources/en/auth';
import { authTextHi } from '@/resources/hi/auth';

describe('UseText', () => {
  afterEach(() => setMissingReporter(null));

  it('returns the text of the key in the chosen language', () => {
    expect(translate('en', 'auth.welcome.start')).toBe('Get started');
    expect(translate('hi', 'auth.welcome.start')).toBe('शुरू करें');
  });

  it('fills the placeholders with plain values and leaves unknown ones', () => {
    expect(translate('en', 'auth.welcome.title', { programme: 'Road Mitra' })).toBe('Welcome to Road Mitra');
    expect(translate('en', 'auth.code.digit', { n: 3 })).toBe('Digit 3');
    expect(translate('en', 'auth.code.sentTo')).toBe('Code sent to {mobile}.');
    expect(translate('en', 'auth.welcome.title', { programme: '$& <b>x</b>' })).toBe('Welcome to $& <b>x</b>');
  });

  it('shows the English text when the Hindi table lacks the key, and reports it once', () => {
    const seen: string[] = [];
    setMissingReporter((k) => seen.push(k));
    (authTextEn as Record<string, string>)['auth.test.only'] = 'English only';
    try {
      expect(translate('hi', 'auth.test.only')).toBe('English only');
      expect(translate('hi', 'auth.test.only')).toBe('English only');
    } finally {
      delete (authTextEn as Record<string, string>)['auth.test.only'];
    }
    expect(seen).toEqual(['hi:auth.test.only']);
  });

  it('shows the key for a key that no table holds, reports it once and carries no personal data', () => {
    const seen: string[] = [];
    setMissingReporter((k) => seen.push(k));
    expect(translate('en', 'auth.nothing.here', { name: 'Amit' })).toBe('auth.nothing.here');
    translate('en', 'auth.nothing.here', { name: 'Amit' });
    expect(seen).toEqual(['en:auth.nothing.here']);
    expect(seen.join()).not.toContain('Amit');
  });

  it('makes a text function that follows the store', () => {
    const store = new LanguageStore();
    const t = makeText(store);
    expect(t('auth.code.verify')).toBe(authTextEn['auth.code.verify']);
    store.set('hi');
    expect(t('auth.code.verify')).toBe(authTextHi['auth.code.verify']);
  });

  it('works as a hook: the markup follows the language of the store', () => {
    const store = new LanguageStore();
    const View = () => <b>{useText(store)('auth.welcome.start')}</b>;
    expect(renderToStaticMarkup(<View />)).toBe('<b>Get started</b>');
    store.set('hi');
    expect(renderToStaticMarkup(<View />)).toBe('<b>शुरू करें</b>');
  });

  it('splits a text at a slot so the caller can put an element there', () => {
    expect(splitSlot('You are at {dealer} (from the QR code)', 'dealer')).toEqual(['You are at ', ' (from the QR code)']);
    expect(splitSlot('no slot here', 'dealer')).toBeNull();
  });
});
