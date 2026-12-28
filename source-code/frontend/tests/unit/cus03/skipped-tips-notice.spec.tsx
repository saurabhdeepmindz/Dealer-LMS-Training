/**
 * @file    skipped-tips-notice.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-06
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the notice that offers the skipped tips again, as the HF page draws it: 'You skipped 2 tips: 2, 4.' with the question, the note that the stage stays open, and the buttons 'Go back to skipped tips' and 'Not now' (home); English and Hindi; the stage name is shown as text.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { SkippedTipsActions, SkippedTipsNotice, skippedList } from '@/features/programme/components/SkippedTipsNotice';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import { classNames, hfView, textLines } from '../cus01/support/hf';

const FILE = 'HF-CUS-06-lesson-tip-awareness.html';
const VIEW = 'skipped-tips-offered-again';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const notice = (skipped: number[] = [2, 4], stage = 'Awareness', l: 'en' | 'hi' = 'en'): string => renderToStaticMarkup(<SkippedTipsNotice skipped={skipped} stageName={stage} store={lang(l)} />);
const actions = (l: 'en' | 'hi' = 'en', onGoBack?: () => void): string => renderToStaticMarkup(<SkippedTipsActions onGoBack={onGoBack ?? (() => undefined)} store={lang(l)} />);

describe('SkippedTipsNotice (HF-CUS-06 skipped-tips-offered-again)', () => {
  it('draws the warning with the classes and the texts of the HF page', () => {
    const html = notice();
    const hf = new Set(classNames(hfView(FILE, VIEW)));
    for (const c of ['cx-alert', 'warn', 'cx-note']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    const hfText = textLines(hfView(FILE, VIEW)).join(' ');
    for (const line of ['You skipped 2 tips: 2, 4.', 'Do you want to go back to them before you finish?', 'Awareness stays open until the skipped tips are seen.']) {
      expect([line, hfText.includes(line), textLines(html).join(' ').includes(line)]).toEqual([line, true, true]);
    }
  });
  it('names the skipped tips in order, whatever order they came in', () => {
    expect(skippedList([4, 2])).toBe('2, 4');
    expect(notice([3, 1, 5])).toContain('You skipped 3 tips: 1, 3, 5.');
  });
  it('says it in the singular for one tip, and still offers it, because the stage cannot be finished with a tip not seen', () => {
    const html = notice([3]);
    expect(html).toContain('You skipped tip 3.');
    expect(html).toContain('Do you want to go back to it before you finish?');
  });
  it('shows the stage name as text', () => {
    const html = notice([2, 4], '<b>Tricky</b> stage');
    expect(html).not.toContain('<b>Tricky</b>');
    expect(html).toContain('&lt;b&gt;Tricky&lt;/b&gt; stage stays open');
  });
  it('writes the notice in Hindi', () => {
    const html = notice([2, 4], 'जागरूकता', 'hi');
    expect(html).toContain('आपने 2 सुझाव छोड़े: 2, 4।');
    expect(html).toContain('जागरूकता');
  });
});

describe('SkippedTipsActions', () => {
  it('draws the button that goes back to the skipped tips and the link that leaves for the home screen, as the HF page does', () => {
    const html = actions();
    const hf = hfView(FILE, VIEW);
    expect(hf).toContain('Go back to skipped tips');
    expect(hf).toContain('Not now');
    expect(html).toContain('>Go back to skipped tips<');
    expect(html).toContain(`<a class="cx-btn sec" href="${ROUTES.home}">Not now</a>`);
    expect(html).toContain('type="button"');
  });
  it('writes the buttons in Hindi', () => {
    const html = actions('hi');
    expect(html).toContain('छोड़े गए सुझावों पर वापस जाएँ');
    expect(html).toContain('अभी नहीं');
  });
});
