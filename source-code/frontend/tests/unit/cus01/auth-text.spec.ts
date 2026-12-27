/**
 * @file    auth-text.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-09, ST-CUS01-007-FE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every text of the four customer screens is in the English table (and, from Task 4, in the Hindi table with the same
 * keys and the same placeholders); no text names a tenant or a company.
 */
import { authTextEn } from '@/resources/en/auth';
import { authTextHi } from '@/resources/hi/auth';

const SCREENS = ['common', 'welcome', 'register', 'consent', 'code'];
const HF_TEXTS = [
  'Get started', 'I already registered', 'Create your profile', 'Your name', 'Mobile number', 'Send code', 'Read what you agree to',
  'Please enter your name.', 'Enter a 10-digit mobile number.', 'Please agree to continue.', 'This mobile number is already registered.',
  'Send me a code to sign in', 'Use another number', 'We could not send the text message.', 'Try again', 'Change the number',
  'What you agree to', 'Read the full text', 'Back to registration', 'The full text did not load.', 'Enter the code', 'Change number',
  'Resend code', 'Verify', 'That code is not right. Please try again.', 'This code has expired.', 'Send a new code', 'Too many wrong codes.',
  'Back to start',
];

describe('AuthTextEn', () => {
  const keys = Object.keys(authTextEn);

  it('keys every text as auth.<screen>.<key> for the five areas of the four screens', () => {
    expect(keys.length).toBeGreaterThan(60);
    for (const k of keys) {
      const m = /^auth\.([a-z]+)\.[A-Za-z0-9]+$/.exec(k);
      expect(m, k).not.toBeNull();
      expect(SCREENS).toContain(m?.[1]);
    }
  });

  it('holds the text of every HF page as it is drawn', () => {
    const values = new Set(Object.values(authTextEn));
    for (const text of HF_TEXTS) expect(values.has(text), text).toBe(true);
  });

  it('writes the Hindi language button in Devanagari and holds no broken characters', () => {
    expect(authTextEn['auth.common.langHi']).toBe('हिं');
    for (const [k, v] of Object.entries(authTextEn)) expect(v, k).not.toMatch(/[\u00c0-\u00ff]|\ufffd/);
  });

  it('has no empty text and names no tenant or company', () => {
    for (const [k, v] of Object.entries(authTextEn)) {
      expect(v.trim().length, k).toBeGreaterThan(0);
      expect(v, k).not.toMatch(/hero|motocorp|dealer-lms/i);
    }
  });
});

describe('AuthTextHi', () => {
  const holes = (s: string): string[] => [...s.matchAll(/\{([a-z]+)\}/g)].map((m) => m[1] ?? '').sort();
  const SAME_AS_ENGLISH = new Set(['auth.common.langEn', 'auth.register.mobilePrefix', 'auth.register.mobilePlaceholder']);

  it('has exactly the keys of the English table', () => {
    expect(Object.keys(authTextHi).sort()).toEqual(Object.keys(authTextEn).sort());
  });

  it('uses the same placeholders as the English text of each key', () => {
    for (const k of Object.keys(authTextEn)) expect(holes(authTextHi[k] ?? ''), k).toEqual(holes(authTextEn[k] ?? ''));
  });

  it('leaves nothing in English: every text carries Devanagari, except three technical values', () => {
    for (const [k, v] of Object.entries(authTextHi)) {
      expect(v.trim().length, k).toBeGreaterThan(0);
      if (SAME_AS_ENGLISH.has(k)) continue;
      expect(/[\u0900-\u097F]/.test(v), k).toBe(true);
    }
  });

  it('shows the HF Hindi texts of the welcome screen', () => {
    expect(authTextHi['auth.welcome.start']).toBe('शुरू करें');
    expect(authTextHi['auth.welcome.registered']).toBe('मैं पहले से पंजीकृत हूँ');
    expect(authTextHi['auth.welcome.stage1']).toBe('1 जागरूकता');
    expect(authTextHi['auth.welcome.languageNote']).toBe('भाषा: ऊपर के बटन से बदलें');
  });

  it('names no tenant or company', () => {
    for (const [k, v] of Object.entries(authTextHi)) expect(v, k).not.toMatch(/hero|motocorp/i);
  });
});
