/**
 * @file    hotspot-picture.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-03
 * @tc      TC-CUS03-010-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the vehicle picture with its red points, as the HF page draws it: the picture box with the caption of the model, one button for each point (a generic picture has none), a tap on a point chooses it and a tap on the same point closes it, and every title, note and alternative text is shown as text (nothing runs).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { HotspotPicture, nextChosen, pointStyle, type HotspotPictureProps } from '@/features/programme/components/HotspotPicture';
import { PointNote } from '@/features/programme/components/PointNote';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView } from '../cus01/support/hf';

const FILE = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const POINTS = [{ id: 'p1', title: 'Front brake lever', note: 'Squeeze smoothly, never grab.' }, { id: 'p2', title: 'Rear brake pedal', note: 'Press with the right foot together with the front brake.' }];
const draw = (p: Partial<HotspotPictureProps> = {}, l: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<HotspotPicture address="/media/bike.png" alt="Front brake and rear brake of the vehicle" aiGenerated={false} status="loading" model="Model One" points={POINTS} chosenId={null} onPoint={() => undefined} store={lang(l)} {...p} />);

describe('HotspotPicture (HF-CUS-07 main)', () => {
  it('draws the picture box, the caption with the model and one button for each point, with the classes of the HF page', () => {
    const html = draw();
    const hf = new Set(classNames(hfView(FILE, 'main')));
    for (const c of ['cx-pic', 'cap', 'cx-spot']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('Picture: Model One \u00b7 Front brake and rear brake of the vehicle');
    expect([...html.matchAll(/class="cx-spot/g)]).toHaveLength(2);
    expect(html).toContain('aria-label="Front brake lever"');
    expect(html).toContain('aria-label="Rear brake pedal"');
    expect(html).toContain('type="button"');
  });
  it('places a point where the content says, and spreads the points evenly along the picture when it says nothing', () => {
    expect(pointStyle({ id: 'a', title: 'A', note: 'n', x: 22, y: 58 }, 0, 2)).toEqual({ left: 'calc(22% - 24px)', top: 'calc(58% - 24px)' });
    expect(pointStyle(POINTS[0]!, 0, 2).left).toBe('calc(33.3% - 24px)');
    expect(pointStyle(POINTS[1]!, 1, 2).left).toBe('calc(66.7% - 24px)');
    expect(pointStyle(POINTS[1]!, 1, 2).top).toBe('calc(62% - 24px)');
  });
  it('marks the chosen point as on and pressed, and no other', () => {
    const html = draw({ chosenId: 'p2' });
    expect(html).toContain('class="cx-spot on"');
    expect([...html.matchAll(/aria-pressed="true"/g)]).toHaveLength(1);
    expect([...html.matchAll(/aria-pressed="false"/g)]).toHaveLength(1);
  });
  it('draws a generic picture with no points as a picture only', () => {
    const html = draw({ points: [], model: null });
    expect(html).not.toContain('cx-spot');
    expect(html).toContain('Picture: Front brake and rear brake of the vehicle');
  });
  it('chooses a point on a tap and closes it on a second tap on the same point', () => {
    expect(nextChosen(null, 'p1')).toBe('p1');
    expect(nextChosen('p1', 'p2')).toBe('p2');
    expect(nextChosen('p1', 'p1')).toBeNull();
  });
  it('writes the caption in Hindi', () => {
    expect(draw({ alt: 'आगे और पीछे का ब्रेक' }, 'hi')).toContain('तस्वीर: Model One \u00b7 आगे और पीछे का ब्रेक');
  });
});

describe('TC-CUS03-010-S02 HotspotPicture (A03): point notes and tip text are shown as text and do not run', () => {
  const EVIL = [{ id: 'e1', title: '"><script>alert(1)</script>', note: '<img src=x onerror=alert(2)>' }];
  it('shows a point title with markup in its label as text, so nothing runs', () => {
    const html = draw({ points: EVIL });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&quot;&gt;&lt;script&gt;');
  });
  it('shows an alternative text and a model name with markup as text', () => {
    const html = draw({ alt: '<script>alert(3)</script>', model: '<b>Model</b>' });
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<b>Model</b>');
    expect(html).toContain('&lt;script&gt;');
  });
  it('shows the note of a chosen point with markup as text when the note is drawn with the picture', () => {
    const page = renderToStaticMarkup(<><HotspotPicture address={null} alt="x" aiGenerated={false} status="loading" model={null} points={EVIL} chosenId="e1" onPoint={() => undefined} store={lang('en')} /><PointNote point={EVIL[0]!} store={lang('en')} /></>);
    expect(page).not.toContain('<script>');
    expect(page).not.toContain('<img src=x');
    expect(page).toContain('&lt;img src=x onerror=alert(2)&gt;');
  });
});
