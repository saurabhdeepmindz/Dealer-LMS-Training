/**
 * @file    stage-list.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-03
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the list draws one card per stage in the order given (four stages or fewer); with more than four the finished stages fold into one line, the next stage is a full card and the later stages are short rows (three shown, the rest on request); English and Hindi; the markup of the HF pages (CUS-05, CUS-49) is used.
 */
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { StageList, foldLayout } from '@/features/programme/components/StageList';
import type { StageItem, StageState } from '@/features/programme/types/programme.types';
import { LanguageStore } from '@/store/language.store';
import { homeTextHi } from '@/resources/hi/programme-home';
import { classNames, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const store = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const make = (n: number, states: StageState[]): StageItem[] => states.map((state, i) => ({
  stageId: `s${i + 1}`, number: i + 1, name: `Stage ${i + 1}`, parts: ['A', 'B'], state, percent: state === 'done' ? 100 : 0,
  ...(state === 'locked' ? { blockedBy: `Stage ${i}` } : { href: `/learn/s${i + 1}/p1` }),
})).slice(0, n);
const THREE = make(3, ['done', 'open', 'locked']);
const SIX = make(6, ['done', 'done', 'open', 'locked', 'locked', 'locked']);
const NINE = make(9, ['done', 'done', 'open', 'locked', 'locked', 'locked', 'locked', 'locked', 'locked']);
const draw = (items: StageItem[], l: 'en' | 'hi' = 'en', extra: { showDone?: boolean; showAll?: boolean } = {}) =>
  renderToStaticMarkup(<StageList items={items} store={store(l)} initialShowDone={extra.showDone} initialShowAll={extra.showAll} />);
const hfFile = (f: string) => readFileSync(new URL(`../../../../../docs/HF-Mockups/HighFidelity/05-Customer/${f}`, import.meta.url), 'utf8');
const count = (s: string, needle: string) => s.split(needle).length - 1;

describe('StageList with four stages or fewer', () => {
  it('draws one card per stage in the order given inside the column of the HF page', () => {
    const out = draw(THREE);
    expect(out).toContain('<div style="display:flex;flex-direction:column;gap:12px">');
    expect(count(out, 'cx-stage ')).toBe(3);
    expect(out.indexOf('Stage 1')).toBeLessThan(out.indexOf('Stage 2'));
    expect(out.indexOf('Stage 2')).toBeLessThan(out.indexOf('Stage 3'));
  });
  it('keeps the order of the list even when it is not the order of the numbers', () => {
    const out = draw([THREE[1]!, THREE[0]!]);
    expect(out.indexOf('Stage 2')).toBeLessThan(out.indexOf('Stage 1'));
  });
  it('draws four stages as four cards and no fold', () => {
    const out = draw(make(4, ['done', 'done', 'open', 'locked']));
    expect(count(out, 'cx-stage ')).toBe(4);
    expect(out).not.toContain('sdone');
  });
  it('a locked card is not a link', () => {
    expect(draw(THREE)).not.toContain('href="/learn/s3');
  });
  it('draws nothing for an empty list', () => {
    expect(draw([])).toBe('');
  });
  it('uses only classes that the HF page has', () => {
    const F = 'HF-CUS-05-home-the-three-stages.html';
    const hf = new Set([...classNames(hfView(F, 'main')), ...classNames(hfView(F, 'all-stages-done'))]);
    for (const c of classNames(draw(THREE)).filter((x) => x !== 'sr-only')) expect([c, hf.has(c)]).toEqual([c, true]);
  });
});

describe('StageList with more than four stages (CUS-49)', () => {
  const page = hfFile('HF-CUS-49-how-the-screens-grow-more-questions-and-.html');
  const hf = { has: (c: string) => new RegExp(`["' ]${c}["' ]`).test(page) };
  it('folds the finished stages into one line with the count of finished and all stages', () => {
    const out = draw(SIX);
    expect(out).toContain('<button type="button" class="cx-link sdone"');
    expect(out).toContain('Completed stages (2 of 6)');
    expect(out).toContain('▸');
    expect(out).not.toContain('Stage 1');
  });
  it('shows the finished stages as short rows when the line is opened', () => {
    const out = draw(SIX, 'en', { showDone: true });
    expect(out).toContain('▾');
    expect(out).toContain('<div class="cb-stack">');
    expect(out).toContain('Stage 1');
    expect(out).toContain('Stage 2');
  });
  it('shows the next stage in full as a card under Your next stage', () => {
    const out = draw(SIX);
    expect(out).toContain('<div class="cx-eyebrow">Your next stage</div>');
    expect(out).toContain('<a class="cx-stage open" href="/learn/s3/p1">');
    expect(count(out, 'cx-stage ')).toBe(1);
  });
  it('shows the later stages as short rows under Coming up with their count', () => {
    const out = draw(SIX);
    expect(out).toContain('<div class="cx-eyebrow">Coming up (3)</div>');
    expect(count(out, 'cx-stage-row')).toBe(3);
    expect(out).not.toContain('Show all');
  });
  it('shows only three of the later stages and a button to show all when there are more', () => {
    const out = draw(NINE);
    expect(count(out, 'cx-stage-row')).toBe(3);
    expect(out).toContain('class="cx-link sall"');
    expect(out).toContain('Show all 6 coming up');
    expect(out).toContain('Coming up (6)');
  });
  it('shows all the later stages with a button to show fewer when asked', () => {
    const out = draw(NINE, 'en', { showAll: true });
    expect(count(out, 'cx-stage-row')).toBe(6);
    expect(out).toContain('Show fewer');
  });
  it('uses only classes that the HF page has', () => {
    for (const c of classNames(draw(NINE, 'en', { showDone: true, showAll: true })).filter((x) => x !== 'sr-only')) expect([c, hf.has(c)]).toEqual([c, true]);
  });
  it('the fold layout is a pure choice: finished, next, coming up and what is shown', () => {
    const l = foldLayout(NINE, false, false);
    expect(l.done.map((i) => i.stageId)).toEqual(['s1', 's2']);
    expect(l.next?.stageId).toBe('s3');
    expect(l.coming).toHaveLength(6);
    expect(l.shown).toHaveLength(3);
    expect(l.more).toBe(true);
    expect(foldLayout(NINE, true, true).shown).toHaveLength(6);
    expect(foldLayout(SIX, false, false).more).toBe(false);
  });
  it('with every stage finished the list is only the folded line', () => {
    const out = draw(make(5, ['done', 'done', 'done', 'done', 'done']));
    expect(out).toContain('Completed stages (5 of 5)');
    expect(out).not.toContain('Your next stage');
    expect(out).not.toContain('Coming up');
  });
  it('with nothing finished there is no folded line', () => {
    const out = draw(make(5, ['open', 'locked', 'locked', 'locked', 'locked']));
    expect(out).not.toContain('sdone');
    expect(out).toContain('Your next stage');
  });
  it('draws the labels in Hindi from the Hindi file', () => {
    const out = draw(NINE, 'hi');
    expect(out).toContain(homeTextHi['home.fold.next']!);
    expect(out).toContain(homeTextHi['home.fold.coming']!.replace('{count}', '6'));
    expect(out).toContain(homeTextHi['home.fold.done']!.replace('{done}', '2').replace('{total}', '9'));
  });
});
