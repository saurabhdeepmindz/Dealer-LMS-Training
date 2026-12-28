/**
 * @file    guide-card-slot-ux-spec.spec.ts
 * @module  Frontend
 * @story   US-CUS03-012
 * @subtask ST-CUS03-012-IN-02
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: runs the UX walk of the guide card line (tests/ux/guide-card-slot.ux.spec.ts) on the built slot against the lines of HF-CUS-05, 06, 07 and 08 in English and Hindi, and proves the walk fails when the control it walks is taken away (no subtitle line, a sound button with no label, English left in Hindi, a text of the page missing, an unknown class).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuideCardSlot } from '@/components/shared/GuideCardSlot';
import { GuideCardStore } from '@/store/guide-card.store';
import { LanguageStore } from '@/store/language.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { homeTextHi } from '@/resources/hi/programme-home';
import { GuideCardSlotUxSpec, type GuideScreen, type GuideWorld } from '../../ux/guide-card-slot.ux.spec';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });

const FILES: Record<GuideScreen, string> = {
  home: 'HF-CUS-05-home-the-three-stages.html',
  'tip-awareness': 'HF-CUS-06-lesson-tip-awareness.html',
  'tip-education': 'HF-CUS-07-lesson-tip-education-know-your-bike.html',
  complete: 'HF-CUS-08-stage-complete.html',
};
const TEXTS: Record<GuideScreen, string> = {
  home: "Great to see you again, Amit! Let's carry on with Awareness. It takes about 5 minutes.",
  'tip-awareness': 'Walk round it before you ride',
  'tip-education': 'Know your bike',
  complete: 'Well done, Amit! You finished Awareness. Next, let us look at your own bike.',
};
const draw = (screen: GuideScreen, l: 'en' | 'hi'): string => renderToStaticMarkup(createElement(TenantProvider, { store: look },
  createElement(GuideCardSlot, { variant: screen === 'home' || screen === 'complete' ? 'message' : 'strip', text: TEXTS[screen], name: 'Amit Kumar', store: new LanguageStore(mem(), l), guide: new GuideCardStore() })));

const world = (over: (screen: GuideScreen, l: 'en' | 'hi', html: string) => string = (_s, _l, h) => h, hindi: readonly string[] = [homeTextHi['guide.subtitle']!, homeTextHi['guide.sound.on']!, homeTextHi['guide.open']!]): GuideWorld => ({
  built: (s, l) => over(s, l, draw(s, l)),
  reference: (s) => hfView(FILES[s], 'main'),
  hindi,
  english: ['Guide &amp; transcript', 'Sound on', 'Open guide and transcript'],
});

describe('GuideCardSlotUxSpec on the built slot', () => {
  it('walks the guide card line of the four screens against the HF pages and finds no problem', () => {
    const r = new GuideCardSlotUxSpec().run(world());
    expect(r.problems).toEqual([]);
    expect(r.ok).toBe(true);
  });
  it('finds the line of the HF page by its class: the assistant card or the guide strip', () => {
    const spec = new GuideCardSlotUxSpec();
    expect(spec.lineOf(hfView(FILES.home, 'main'))).toContain('cx-asst-text');
    expect(spec.lineOf(hfView(FILES['tip-awareness'], 'main'))).toContain('cx-iconbtn');
    expect(spec.lineOf('<p>nothing</p>')).toBe('');
  });
});

describe('GuideCardSlotUxSpec fails when the control it walks is taken away', () => {
  it('fails when the subtitle line (Guide and transcript) is gone: subtitles must always be on', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'tip-awareness' && l === 'en' ? h.replace(/<small>[^<]*<\/small>/, '') : h)));
    expect(r.ok).toBe(false);
    expect(r.problems.join(' ')).toContain('subtitle');
  });
  it('fails when the sound button has no label', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'tip-education' && l === 'en' ? h.replace(/ aria-label="Sound on"/, '') : h)));
    expect(r.problems.join(' ')).toContain('sound button');
  });
  it('fails when the expand control has no label', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'tip-awareness' && l === 'en' ? h.replace(/ aria-label="Open guide and transcript"/, '') : h)));
    expect(r.problems.join(' ')).toContain('expand control');
  });
  it('fails when a text of the HF line is missing', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'complete' && l === 'en' ? h.replace('Mitra', 'Bot') : h)));
    expect(r.problems.join(' ')).toContain('Mitra');
  });
  it('fails when a class that the HF page does not have is used', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'home' && l === 'en' ? h.replace('cx-asst-text', 'cx-asst-text fancy') : h)));
    expect(r.problems.join(' ')).toContain('fancy');
  });
  it('fails when English is left in Hindi, or a Hindi text is missing', () => {
    const left = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'tip-awareness' && l === 'hi' ? h.replace(homeTextHi['guide.sound.on']!, 'Sound on') : h)));
    expect(left.problems.join(' ')).toContain('English text "Sound on"');
    const missing = new GuideCardSlotUxSpec().run(world(undefined, ['no such Hindi text']));
    expect(missing.problems.join(' ')).toContain('Hindi text "no such Hindi text" is missing');
  });
  it('fails when the line shows a mobile number', () => {
    const r = new GuideCardSlotUxSpec().run(world((s, l, h) => (s === 'home' && l === 'en' ? h.replace('Mitra', 'Mitra 9876543210') : h)));
    expect(r.problems.join(' ')).toContain('number');
  });
});
