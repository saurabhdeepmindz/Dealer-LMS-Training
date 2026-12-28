/**
 * @file    tip-progress-bar.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-04
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the segmented bar and the text 'Tip N of M' of a tip screen, as the HF page draws them: the current tip is red (on), tips seen are pink (seen), tips skipped are amber (skip), and each colour has a text label as well; English and Hindi.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TipProgressBar, barSegments, type TipProgressBarProps } from '@/features/programme/components/TipProgressBar';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView } from '../cus01/support/hf';

const FILE = 'HF-CUS-06-lesson-tip-awareness.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const draw = (p: Partial<TipProgressBarProps> = {}, l: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<TipProgressBar current={1} states={['todo', 'todo', 'todo', 'todo', 'todo']} store={lang(l)} {...p} />);
const segs = (html: string): string[] => [...html.matchAll(/<i class="([^"]*)"/g)].map((m) => m[1]!);

describe('TipProgressBar main (HF-CUS-06 main)', () => {
  it('draws the heading, the counter and the bar with the classes and the texts of the HF page', () => {
    const html = draw();
    const hf = new Set(classNames(hfView(FILE, 'main')));
    for (const c of ['cx-hd', 'cx-seg', 'on']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('<b>Safety tips</b>');
    expect(html).toContain('<span>Tip 1 of 5</span>');
  });
  it('draws one segment for each tip and marks the bar as a progress bar with its range', () => {
    const html = draw();
    expect(segs(html)).toHaveLength(5);
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuemin="1"');
    expect(html).toContain('aria-valuemax="5"');
    expect(html).toContain('aria-valuenow="1"');
  });
  it('makes the current tip red (on), the tips seen pink (seen) and the tips skipped amber (skip), as the HF skipped-tips state does', () => {
    const html = draw({ current: 5, states: ['seen', 'skipped', 'seen', 'skipped', 'todo'] });
    expect(segs(html)).toEqual(['seen', 'skip', 'seen', 'skip', 'on']);
    expect(html).toContain('<span>Tip 5 of 5</span>');
    const hf = hfView(FILE, 'skipped-tips-offered-again');
    expect([...hf.matchAll(/<i class="([^"]*)"/g)].map((m) => m[1])).toEqual(['seen', 'skip', 'seen', 'skip', 'on']);
  });
  it('shows the current tip as on even when it is one that was skipped before (the customer went back to it)', () => {
    expect(segs(draw({ current: 2, states: ['seen', 'skipped', 'todo', 'todo', 'todo'] }))[1]).toBe('on');
  });
  it('gives each colour a text label as well, so colour is not the only signal', () => {
    const html = draw({ current: 3, states: ['seen', 'skipped', 'todo', 'todo', 'todo'] });
    expect(html).toContain('Seen');
    expect(html).toContain('Skipped');
    expect(html).toContain('This tip');
    expect(html).toContain('Not seen yet');
    expect(html).toContain('sr-only');
  });
  it('takes the left part of the heading from the screen (the Education screen puts its model picker there)', () => {
    const html = draw({ lead: <a className="cx-link" href="#pick">Pick</a> });
    expect(html).toContain('class="cx-link"');
    expect(html).not.toContain('Safety tips');
  });
});

describe('TipProgressBar Hindi (HF-CUS-06 hindi-text)', () => {
  it('writes the heading, the counter and the labels in Hindi, and the numbers stay the same', () => {
    const html = draw({}, 'hi');
    expect(html).toContain('सुरक्षा सुझाव');
    expect(html).toContain('सुझाव 1 / 5');
    expect(html).toContain('aria-valuenow="1"');
    expect(segs(html)).toEqual(['on', '', '', '', '']);
  });
});

describe('barSegments', () => {
  it('works out the class and the label key of each segment from the position of the current tip and the states', () => {
    expect(barSegments(2, ['seen', 'skipped', 'todo'])).toEqual([
      { className: 'seen', label: 'lesson.state.seen' },
      { className: 'on', label: 'lesson.state.current' },
      { className: '', label: 'lesson.state.todo' },
    ]);
    expect(barSegments(1, ['todo', 'skipped'])[1]).toEqual({ className: 'skip', label: 'lesson.state.skipped' });
  });
});
