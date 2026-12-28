/**
 * @file    guide-card-slot.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-012
 * @subtask ST-CUS03-012-FE-01
 * @tc      TC-CUS03-012-E01..E05, TC-CUS03-012-P01..P05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the guide card slot of the customer screens. It draws the assistant line (message form on home and complete, strip form on the tip screens) with the markup of the HF pages, hands the card only the first name, the language, the text and subtitles-on, acts on the sound and expand events only, and works without the card (the chat is another code base; a fake card stands in here).
 */
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuideCardSlot, handleCardEvent, toggleExpanded, toggleSound, type GuideCardPort, type GuideCardPortProps } from '@/components/shared/GuideCardSlot';
import { GuideCardStore } from '@/store/guide-card.store';
import { LanguageStore } from '@/store/language.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { GUIDE_CARD_FIELDS } from '@/lib/guide-card/guide-card-context';
import { homeTextHi } from '@/resources/hi/programme-home';
import { classNames, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const page = (el: ReactElement): string => renderToStaticMarkup(<TenantProvider store={look}>{el}</TenantProvider>);
const HOME = 'HF-CUS-05-home-the-three-stages.html';
const TIP1 = 'HF-CUS-06-lesson-tip-awareness.html';
const TIP2 = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const DONE = 'HF-CUS-08-stage-complete.html';
const hfClasses = (f: string) => new Set(classNames(hfView(f, 'main')));
const onlyHfClasses = (out: string, f: string) => { const hf = hfClasses(f); for (const c of classNames(out)) expect([c, hf.has(c)]).toEqual([c, true]); };

function fakeCard() {
  const seen: GuideCardPortProps[] = [];
  const Card: GuideCardPort = (p) => { seen.push(p); return <div data-fake-card="1">card</div>; };
  return { Card, seen };
}

describe('GuideCardSlot states', () => {
  it('TC-CUS03-012-E01 the message form on the home screen is the assistant card of the HF page with the message text', () => {
    const out = page(<GuideCardSlot variant="message" text="Great to see you again, Amit!" name="Amit Kumar" store={lang('en')} guide={new GuideCardStore()} />);
    expect(out).toContain('cx-asst');
    expect(out).toContain('Great to see you again, Amit!');
    expect(out).toContain('Mitra');
    onlyHfClasses(out, HOME);
  });
  it('TC-CUS03-012-E02 the strip form on a tip screen is the guide strip of the HF page: name, subtitle line, sound and expand buttons', () => {
    const out = page(<GuideCardSlot variant="strip" text="Walk round it before you ride" name="Amit" store={lang('en')} guide={new GuideCardStore()} />);
    expect(out).toContain('<div class="cx-guide">');
    expect(out).toContain('<b>Mitra</b><small>Guide &amp; transcript</small>');
    expect(out).toContain('aria-label="Sound on"');
    expect(out).toContain('aria-label="Open guide and transcript"');
    expect(out).toContain('data-snd');
    onlyHfClasses(out, TIP1);
    onlyHfClasses(out, TIP2);
  });
  it('TC-CUS03-012-E03 the strip in Hindi uses the Hindi labels of the Hindi file', () => {
    const out = page(<GuideCardSlot variant="strip" text="x" name="Amit" store={lang('hi')} guide={new GuideCardStore()} />);
    expect(out).toContain(homeTextHi['guide.subtitle']!);
    expect(out).toContain(`aria-label="${homeTextHi['guide.sound.on']}"`);
    expect(out).toContain(`aria-label="${homeTextHi['guide.open']}"`);
  });
  it('TC-CUS03-012-E04 the message form on the stage complete screen is the assistant card of the HF page, in English and Hindi', () => {
    for (const l of ['en', 'hi'] as const) {
      const out = page(<GuideCardSlot variant="message" text="Well done, Amit! You finished Awareness." name="Amit" store={lang(l)} guide={new GuideCardStore()} />);
      expect(out).toContain('Well done, Amit! You finished Awareness.');
      onlyHfClasses(out, DONE);
    }
  });
  it('TC-CUS03-012-E05 the slot shows nothing when the card is off, and keeps the built-in line when the chat card is not loaded', () => {
    expect(page(<GuideCardSlot variant="message" text="Hi" enabled={false} store={lang('en')} guide={new GuideCardStore()} />)).not.toContain('cx-asst');
    expect(page(<GuideCardSlot variant="strip" text="Hi" enabled={false} store={lang('en')} guide={new GuideCardStore()} />)).not.toContain('cx-guide');
    expect(page(<GuideCardSlot variant="message" text="Hi" store={lang('en')} guide={new GuideCardStore()} />)).toContain('Hi');
  });
  it('the text of the screen is shown as text: markup in it stays characters', () => {
    const out = page(<GuideCardSlot variant="message" text="<img src=x onerror=alert(1)>" store={lang('en')} guide={new GuideCardStore()} />);
    expect(out).not.toContain('<img');
  });
});

describe('GuideCardSlot sound, expand, first visit, all done, stage complete', () => {
  it('TC-CUS03-012-P01 the sound switch reads the tip aloud or mutes it, and subtitles stay on', () => {
    const guide = new GuideCardStore();
    toggleSound(guide);
    const out = page(<GuideCardSlot variant="strip" text="Tip text" store={lang('en')} guide={guide} />);
    expect(guide.snapshot().sound).toBe(false);
    expect(out).toContain('aria-label="Sound off"');
    expect(out).toContain('<small>Guide &amp; transcript</small>');
    toggleSound(guide);
    expect(guide.snapshot().sound).toBe(true);
    const { Card, seen } = fakeCard();
    guide.setSound(false);
    page(<GuideCardSlot variant="strip" text="Tip text" store={lang('en')} guide={guide} card={Card} />);
    expect(seen[0]!.sound).toBe(false);
    expect(seen[0]!.data.subtitles).toBe(true);
  });
  it('TC-CUS03-012-P02 the expand control opens the guide and transcript and closing returns to the same tip', () => {
    const guide = new GuideCardStore();
    const closed = page(<GuideCardSlot variant="strip" text="Walk round it" store={lang('en')} guide={guide} />);
    expect(closed).not.toContain('Transcript');
    toggleExpanded(guide);
    const open = page(<GuideCardSlot variant="strip" text="Walk round it" store={lang('en')} guide={guide} />);
    expect(open).toContain('Transcript');
    expect(open).toContain('Walk round it');
    expect(open).toContain('aria-label="Close guide and transcript"');
    toggleExpanded(guide);
    expect(page(<GuideCardSlot variant="strip" text="Walk round it" store={lang('en')} guide={guide} />)).toBe(closed);
  });
  it('TC-CUS03-012-P03 on the first visit the card is given the first name and the language so that the welcome shows', () => {
    const { Card, seen } = fakeCard();
    page(<GuideCardSlot variant="message" text="Welcome, Amit!" name="Amit Kumar" store={lang('hi')} guide={new GuideCardStore()} card={Card} />);
    expect(seen[0]!.data).toEqual({ firstName: 'Amit', language: 'hi', text: 'Welcome, Amit!', subtitles: true });
  });
  it('TC-CUS03-012-P04 when every stage is done the card is given the text that says the certificate is ready', () => {
    const { Card, seen } = fakeCard();
    page(<GuideCardSlot variant="message" text="Well done, Amit! Your certificate is ready." name="Amit" store={lang('en')} guide={new GuideCardStore()} card={Card} />);
    expect(seen[0]!.data.text).toContain('certificate is ready');
  });
  it('TC-CUS03-012-P05 on the stage complete screen the card is given the name so that it congratulates by name', () => {
    const { Card, seen } = fakeCard();
    page(<GuideCardSlot variant="message" text="Well done, Amit! Next, let us look at your own bike." name="Amit" store={lang('en')} guide={new GuideCardStore()} card={Card} />);
    expect(seen[0]!.data.firstName).toBe('Amit');
    expect(seen[0]!.data.text).toContain('Next');
  });
});

describe('GuideCardSlot hosts the card of the chat code base', () => {
  it('draws the card in place of the built-in line and passes the sound and expand state', () => {
    const { Card, seen } = fakeCard();
    const out = page(<GuideCardSlot variant="strip" text="t" store={lang('en')} guide={new GuideCardStore()} card={Card} />);
    expect(out).toContain('data-fake-card="1"');
    expect(out).not.toContain('cx-guide');
    expect(seen[0]).toMatchObject({ sound: true, expanded: false });
  });
  it('gives the card only the four fields, never a mobile number or a full name', () => {
    const { Card, seen } = fakeCard();
    page(<GuideCardSlot variant="message" text="t" name="+91 98765 43210" store={lang('en')} guide={new GuideCardStore()} card={Card} />);
    expect(Object.keys(seen[0]!.data).sort()).toEqual([...GUIDE_CARD_FIELDS].sort());
    expect(seen[0]!.data.firstName).toBe('');
    expect(JSON.stringify(seen[0]!.data)).not.toContain('98765');
  });
  it('accepts the events sound-changed and expanded-changed and stores them', () => {
    const guide = new GuideCardStore();
    expect(handleCardEvent({ type: 'sound-changed', on: false }, guide)).toBe(true);
    expect(handleCardEvent({ type: 'expanded-changed', open: true }, guide)).toBe(true);
    expect(guide.snapshot()).toEqual({ sound: false, expanded: true });
  });
  it('the Ask event calls the Ask action and changes no state', () => {
    const guide = new GuideCardStore();
    let asked = 0;
    expect(handleCardEvent({ type: 'ask' }, guide, () => { asked += 1; })).toBe(true);
    expect(asked).toBe(1);
    expect(guide.snapshot()).toEqual({ sound: true, expanded: false });
  });
  it('ignores any other event, a payload that is not true or false, and a value that is not an event', () => {
    const guide = new GuideCardStore();
    let asked = 0;
    const ask = () => { asked += 1; };
    for (const bad of [{ type: 'navigate', to: 'https://example.org' }, { type: 'sound-changed', on: 'yes' }, { type: 'expanded-changed' }, { type: 5 }, {}, null, undefined, 'ask', 7, [], { type: 'toString' }]) {
      expect(handleCardEvent(bad, guide, ask)).toBe(false);
    }
    expect(asked).toBe(0);
    expect(guide.snapshot()).toEqual({ sound: true, expanded: false });
  });
  it('a card that draws nothing leaves the slot empty and the screen works', () => {
    const Off: GuideCardPort = () => null;
    expect(() => page(<GuideCardSlot variant="strip" text="t" store={lang('en')} guide={new GuideCardStore()} card={Off} />)).not.toThrow();
  });
});
