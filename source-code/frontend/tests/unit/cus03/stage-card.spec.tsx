/**
 * @file    stage-card.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-04
 * @tc      TC-CUS03-008-S01 (security), supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a stage card is drawn in three states (done, open, locked) with a ring, the name, the parts, the time when the server gives it and a text label as well as the colour; a locked card is not a link and holds no address, and a lock refusal of the server (a pasted link or a changed id) is shown as the home screen with no tip content.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { StageCard, homeAfterRefusal, keyLocked, pressLocked } from '@/features/programme/components/StageCard';
import type { StageItem } from '@/features/programme/types/programme.types';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import { homeTextHi } from '@/resources/hi/programme-home';
import { classNames, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const store = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const FILE = 'HF-CUS-05-home-the-three-stages.html';
const OPEN: StageItem = { stageId: 's1', number: 1, name: 'Awareness', parts: ['Safety tips', 'Helmet tips', "My vehicle's safety"], state: 'open', percent: 33.3, href: '/learn/s1/p1' };
const LOCKED: StageItem = { stageId: 's2', number: 2, name: 'Education', parts: ['Family story', 'Hazard scenarios'], state: 'locked', percent: 0, blockedBy: 'Awareness' };
const DONE: StageItem = { ...OPEN, state: 'done', percent: 100 };
const draw = (item: StageItem, l: 'en' | 'hi' = 'en', onLocked?: (i: StageItem) => void) => renderToStaticMarkup(<StageCard item={item} store={store(l)} onLocked={onLocked} />);

describe('StageCard states', () => {
  it('an open card is a link to its lesson with the ring of its progress, the name and the parts of the HF page', () => {
    const out = draw(OPEN);
    expect(out).toContain('<a class="cx-stage open" href="/learn/s1/p1">');
    expect(out).toContain('stroke-dashoffset="83.8"');
    expect(out).toContain('<div class="g"><b>Awareness</b><small>Safety tips · Helmet tips · My vehicle&#x27;s safety</small></div>');
    expect(hfView(FILE, 'main')).toContain('stroke-dashoffset="83.8"');
  });
  it('a done card is a link for review with the full ring, a tick and the text Done', () => {
    const out = draw(DONE);
    expect(out).toContain('<a class="cx-stage done" href="/learn/s1/p1">');
    expect(out).toContain('stroke-dashoffset="0.0"');
    expect(out).toContain('✓');
    expect(out).toContain('Done');
  });
  it('a locked card is a button-like block with a lock, the text Locked and no link', () => {
    const out = draw(LOCKED);
    expect(out).toContain('class="cx-stage locked"');
    expect(out).toContain('role="button"');
    expect(out).toContain('tabindex="0"');
    expect(out).toContain('data-locked="Awareness"');
    expect(out).not.toContain('<a ');
    expect(out).not.toContain('href=');
    expect(out).toContain('Locked');
  });
  it('uses the classes of the HF page for the three states', () => {
    for (const [item, state] of [[OPEN, 'open'], [DONE, 'done'], [LOCKED, 'locked']] as const) {
      const hf = new Set(classNames(hfView(FILE, state === 'done' ? 'all-stages-done' : 'main')));
      for (const c of classNames(draw(item)).filter((x) => x !== 'sr-only')) expect([c, hf.has(c)]).toEqual([c, true]);
    }
  });
  it('shows the time of the stage only when the server gives it', () => {
    expect(draw({ ...OPEN, minutes: 5 })).toContain('5 min');
    expect(draw(OPEN)).not.toContain(' min');
  });
  it('draws the state label and the time in Hindi from the Hindi file', () => {
    expect(draw(LOCKED, 'hi')).toContain(homeTextHi['home.state.locked']);
    expect(draw({ ...OPEN, minutes: 5 }, 'hi')).toContain(homeTextHi['home.minutes']!.replace('{minutes}', '5'));
  });
  it('shows the stage name as text: markup in it stays characters', () => {
    const out = draw({ ...OPEN, name: '<img src=x onerror=alert(1)>' });
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });
  it('a stage name that came from the tenant is shown as it is, not replaced by a fixed name', () => {
    expect(draw({ ...OPEN, name: 'Night riding' })).toContain('<b>Night riding</b>');
  });
});

describe('TC-CUS03-008-S01 a locked stage reached by a link shows the home screen with no tip content', () => {
  it('TC-CUS03-008-S01 a locked card holds no address and no lesson or part of the stage', () => {
    const out = draw({ ...LOCKED, href: '/learn/s2/p1' });
    expect(out).not.toMatch(/href=|\/learn\//);
    expect(out).not.toContain('p1');
  });
  it('TC-CUS03-008-S01 a tap or the Enter or Space key on a locked card only tells the page; nothing opens', () => {
    const seen: string[] = [];
    const tell = (i: StageItem) => seen.push(i.stageId);
    pressLocked(LOCKED, tell);
    keyLocked({ key: 'Enter', preventDefault: () => undefined }, LOCKED, tell);
    keyLocked({ key: ' ', preventDefault: () => undefined }, LOCKED, tell);
    keyLocked({ key: 'a', preventDefault: () => undefined }, LOCKED, tell);
    expect(seen).toEqual(['s2', 's2', 's2']);
  });
  it('TC-CUS03-008-S01 a tap on a card that is not locked does not tell the page that it is locked', () => {
    const seen: string[] = [];
    pressLocked(OPEN, (i) => seen.push(i.stageId));
    expect(seen).toEqual([]);
  });
  it('TC-CUS03-008-S01 the refusal of the server for a locked or unknown stage (403 or 404) is shown as the home screen', () => {
    expect(homeAfterRefusal(new ApiError(403, 'ACCESS_DENIED', 'x'))).toBe(ROUTES.home);
    expect(homeAfterRefusal(new ApiError(404, 'NOT_FOUND', 'x'))).toBe(ROUTES.home);
  });
  it('TC-CUS03-008-S01 any other error is not turned into the home screen, and a value that is not an error is not either', () => {
    expect(homeAfterRefusal(new ApiError(500, 'INTERNAL', 'x'))).toBeNull();
    expect(homeAfterRefusal(new ApiError(401, 'SESSION_EXPIRED', 'x'))).toBeNull();
    expect(homeAfterRefusal(new Error('x'))).toBeNull();
    expect(homeAfterRefusal(undefined)).toBeNull();
  });
  it('TC-CUS03-008-S01 the home address the refusal gives holds no stage or lesson id', () => {
    expect(homeAfterRefusal(new ApiError(403, 'ACCESS_DENIED', 'x'))).not.toMatch(/learn|s2|p1/);
  });
});
