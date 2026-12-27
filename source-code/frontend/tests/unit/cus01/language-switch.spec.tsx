/**
 * @file    language-switch.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-17
 * @contract API-AUTH-10
 * @hf      HF-CUS-01-welcome.html (cx-lang)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: two buttons (EN and the Hindi one) show which language is chosen; choosing one sets the language store, which makes
 * every text change at once, and tells the screen so it can save the choice after sign-in. Nothing here touches the address, so the
 * dealer token is not lost.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageSwitch, chooseLanguage } from '@/components/layout/LanguageSwitch';
import { LanguageStore } from '@/store/language.store';
import { makeText } from '@/lib/use-text';

describe('LanguageSwitch', () => {
  it('draws EN as chosen by default, as the HF page does', () => {
    expect(renderToStaticMarkup(<LanguageSwitch store={new LanguageStore()} />)).toBe(
      '<div class="cx-lang" role="group" aria-label="Language"><button type="button" class="on" data-l="en" aria-pressed="true">EN</button><button type="button" data-l="hi" aria-pressed="false">हिं</button></div>',
    );
  });

  it('draws the Hindi button as chosen when the store says hi, with the label in Hindi', () => {
    const out = renderToStaticMarkup(<LanguageSwitch store={new LanguageStore(null, 'hi')} />);
    expect(out).toContain('<button type="button" data-l="en" aria-pressed="false">EN</button>');
    expect(out).toContain('class="on" data-l="hi" aria-pressed="true"');
    expect(out).toContain('aria-label="भाषा"');
  });

  it('chooses a language: every text changes at once and the screen is told', () => {
    const store = new LanguageStore();
    const t = makeText(store);
    const told: string[] = [];
    expect(t('auth.welcome.start')).toBe('Get started');
    chooseLanguage(store, 'hi', (l) => told.push(l));
    expect(t('auth.welcome.start')).toBe('शुरू करें');
    expect(told).toEqual(['hi']);
  });

  it('does not tell the screen when the chosen language did not change or is not allowed', () => {
    const store = new LanguageStore();
    const told: string[] = [];
    chooseLanguage(store, 'en', (l) => told.push(l));
    chooseLanguage(store, '<script>' as never, (l) => told.push(l));
    expect(told).toEqual([]);
    expect(store.current()).toBe('en');
  });

  it('has no link and so cannot lose the dealer token of the address', () => {
    expect(renderToStaticMarkup(<LanguageSwitch store={new LanguageStore()} />)).not.toContain('href');
  });
});
