/**
 * @file    stage-row.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-05
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a stage row shows the number, the name, the parts and the state (Done, Open now, Locked) with a text label as well as the sign; an open row links to its lesson, a locked row is not a link; English and Hindi; the markup of the HF page (CUS-49) is used.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { StageRow } from '@/features/programme/components/StageRow';
import type { StageItem } from '@/features/programme/types/programme.types';
import { LanguageStore } from '@/store/language.store';
import { homeTextHi } from '@/resources/hi/programme-home';
import { classNames } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const store = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const ITEM: StageItem = { stageId: 's3', number: 3, name: 'Hazard perception', parts: ['A', 'B'], state: 'open', percent: 0, href: '/learn/s3/p1' };
const draw = (item: Partial<StageItem>, l: 'en' | 'hi' = 'en') => renderToStaticMarkup(<StageRow item={{ ...ITEM, ...item }} store={store(l)} />);

describe('StageRow', () => {
  it('shows the number, the name and the number of parts in the cx-stage-row markup of the HF page', () => {
    const out = draw({});
    expect(out).toContain('class="cx-stage-row"');
    expect(out).toContain('<span class="n">3</span>');
    expect(out).toContain('<span class="g">Hazard perception</span>');
    expect(out).toContain('<small>2 parts</small>');
  });
  it('says 1 part for one part', () => {
    expect(draw({ parts: ['A'] })).toContain('<small>1 part</small>');
  });
  it('an open row links to its first lesson and has the text Open now', () => {
    const out = draw({});
    expect(out.startsWith('<a ')).toBe(true);
    expect(out).toContain('href="/learn/s3/p1"');
    expect(out).toContain('Open now');
  });
  it('a done row shows the tick in the ok circle, the text Done and links for review', () => {
    const out = draw({ state: 'done' });
    expect(out).toContain('<span class="n ok">✓</span>');
    expect(out).toContain('Done');
    expect(out).toContain('href="/learn/s3/p1"');
  });
  it('a locked row is not a link, has no address, shows a lock and the text Locked', () => {
    const out = draw({ state: 'locked', href: undefined });
    expect(out.startsWith('<div ')).toBe(true);
    expect(out).not.toContain('href=');
    expect(out).toContain('Locked');
    expect(out).toContain('<svg');
  });
  it('a locked row has no address even when one is given (the row never links to a locked stage)', () => {
    expect(draw({ state: 'locked', href: '/learn/s3/p1' })).not.toContain('href=');
  });
  it('shows the name as text: markup in a name stays characters', () => {
    const out = draw({ name: '<script>alert(1)</script>' });
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
  });
  it('draws the state and the part count in Hindi from the Hindi file', () => {
    const out = draw({ state: 'locked', href: undefined }, 'hi');
    expect(out).toContain(homeTextHi['home.state.locked']);
    expect(out).toContain(homeTextHi['home.parts.many']!.replace('{count}', '2'));
  });
  it('uses only classes of the HF page (CUS-49 rows)', () => {
    expect(classNames(draw({ state: 'done' })).sort()).toEqual(['cx-stage-row', 'g', 'n', 'ok', 'sr-only'].sort());
  });
});
