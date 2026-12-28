/**
 * @file    coming-soon.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask PLAN (Task 28)
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the placeholder names a known part only, leads back home, and the quiz address opens it.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { comingSoonPath } from '@/constants/addressMap';
import { LanguageStore } from '@/store/language.store';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const draw = (feature?: string) => renderToStaticMarkup(<ComingSoon feature={feature} store={new LanguageStore(mem(), 'en')} />);

describe('ComingSoon', () => {
  it('names the quiz, says it is coming and leads home', () => {
    const out = draw('quiz');
    for (const words of ['Quiz', 'Coming soon', 'href="/home"', 'Back to home']) expect(out).toContain(words);
  });
  it('never shows text taken from the address', () => {
    expect(draw('<script>x</script>')).not.toContain('script');
    expect(draw('anything')).toContain('This part');
  });
  it('has the address of the single placeholder route', () => {
    expect(comingSoonPath('quiz')).toBe('/coming-soon?feature=quiz');
  });
});
