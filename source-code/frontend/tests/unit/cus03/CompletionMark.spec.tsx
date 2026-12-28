/**
 * @file    CompletionMark.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-04
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the heading names the stage number and the count is of seen tips only, in both languages.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { CompletionMark } from '@/features/programme/components/CompletionMark';
import { stageTextHi } from '@/resources/hi/programme-stage';
import { LanguageStore } from '@/store/language.store';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const draw = (seen: number, l: 'en' | 'hi' = 'en') => renderToStaticMarkup(<CompletionMark order={1} tips={{ seen, total: 5, stageName: 'Awareness' }} store={new LanguageStore(mem(), l)}><p>guide</p></CompletionMark>);

describe('CompletionMark', () => {
  it('says the stage is complete and all tips are seen', () => {
    expect(draw(5)).toContain('Stage 1 complete');
    expect(draw(5)).toContain('You have seen all 5 of 5 tips in Awareness.');
  });
  it('never says all when a tip was skipped', () => {
    expect(draw(3)).toContain('You have seen 3 of 5 tips in Awareness.');
  });
  it('puts the guide message between the heading and the mark', () => {
    const out = draw(5);
    expect(out.indexOf('guide')).toBeGreaterThan(out.indexOf('<h1'));
    expect(out.indexOf('guide')).toBeLessThan(out.indexOf('cx-big-check'));
  });
  it('has no count or mark without tips, and draws Hindi', () => {
    expect(renderToStaticMarkup(<CompletionMark order={3} store={new LanguageStore(mem(), 'en')} />)).not.toContain('cx-big-check');
    expect(draw(5, 'hi')).toContain(stageTextHi['stage.title']!.replace('{order}', '1'));
  });
});
