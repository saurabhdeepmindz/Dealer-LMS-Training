/**
 * @file    general-tips-notice.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-05
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the notice for a model that is not covered, as the HF page draws it: 'We do not have tips for your model yet.', the line that general tips follow and the 'General tips.' label, English and Hindi; the number of covered models is not written in the text (it is the tenant's).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { GeneralTipsNotice } from '@/features/programme/components/GeneralTipsNotice';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView, textLines } from '../cus01/support/hf';

const FILE = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const VIEW = 'model-not-covered-general-tips';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const draw = (l: 'en' | 'hi' = 'en'): string => renderToStaticMarkup(<GeneralTipsNotice store={lang(l)} />);

describe('GeneralTipsNotice (HF-CUS-07 model-not-covered-general-tips)', () => {
  it('draws the information notice and the label with the classes of the HF page', () => {
    const html = draw();
    const hf = new Set(classNames(hfView(FILE, VIEW)));
    for (const c of ['cx-alert', 'info', 'cx-note']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
  });
  it('writes the headline and the label as the HF page does', () => {
    const ours = textLines(draw());
    const hf = textLines(hfView(FILE, VIEW));
    for (const line of ['We do not have tips for your model yet.', 'General tips.']) expect([line, hf.includes(line), ours.includes(line)]).toEqual([line, true, true]);
  });
  it('tells the customer to pick another model if they ride a covered one, without writing how many are covered', () => {
    const html = draw();
    expect(html).toContain('Here are general tips that fit every two-wheeler.');
    expect(html).toContain('Pick another model above if you ride one of the covered models.');
    expect(html).not.toMatch(/\bsix\b|\b6\b/);
  });
  it('writes the notice in Hindi', () => {
    const html = draw('hi');
    expect(html).toContain('आपके मॉडल के लिए हमारे पास अभी सुझाव नहीं हैं।');
    expect(html).toContain('सामान्य सुझाव।');
  });
});
