/**
 * @file    point-note.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-04
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the note under the vehicle picture, as the HF page draws it: the hint 'Tap a red point on the picture to learn more.' while no point is chosen, the title and the note of the chosen point as plain text with a close control, English and Hindi.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { PointNote, type PointNoteProps } from '@/features/programme/components/PointNote';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView, textLines } from '../cus01/support/hf';

const FILE = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const POINT = { id: 'p1', title: 'Front brake lever', note: 'Squeeze smoothly, never grab.' };
const draw = (p: Partial<PointNoteProps> = {}, l: 'en' | 'hi' = 'en'): string => renderToStaticMarkup(<PointNote point={null} store={lang(l)} {...p} />);

describe('PointNote (HF-CUS-07 main)', () => {
  it('shows the hint, in the card of the HF page, while no point is chosen', () => {
    const html = draw();
    expect(classNames(html)).toContain('cx-card');
    expect(classNames(hfView(FILE, 'main'))).toContain('cx-card');
    expect(textLines(html)).toContain('Tap a red point on the picture to learn more.');
    expect(textLines(hfView(FILE, 'main'))).toContain('Tap a red point on the picture to learn more.');
    expect(html).not.toContain('<button');
  });
  it('shows the title and the note of the chosen point as plain text, as the HF page does (point-note-open)', () => {
    const html = draw({ point: POINT });
    expect(html).toContain('<b>Front brake lever.</b> Squeeze smoothly, never grab.');
    expect(html).not.toContain('Tap a red point');
  });
  it('shows a close control for a chosen point when the screen gives one, and nothing to close otherwise', () => {
    expect(draw({ point: POINT, onClose: () => undefined })).toContain('>Close<');
    expect(draw({ point: POINT })).not.toContain('Close');
    expect(draw({ onClose: () => undefined })).not.toContain('Close');
  });
  it('is announced to a screen reader when it changes', () => {
    expect(draw({ point: POINT })).toContain('aria-live="polite"');
  });
  it('shows a title and a note with markup as text, so nothing runs', () => {
    const html = draw({ point: { id: 'p2', title: '<img src=x onerror=alert(1)>', note: '<script>alert(2)</script>' } });
    expect(html).not.toContain('<img');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
  it('writes the hint and the close control in Hindi', () => {
    expect(draw({}, 'hi')).toContain('और जानने के लिए तस्वीर पर लाल बिंदु दबाएँ।');
    expect(textLines(hfView(FILE, 'hindi-text'))).toContain('और जानने के लिए तस्वीर पर लाल बिंदु दबाएँ।');
    expect(draw({ point: POINT, onClose: () => undefined }, 'hi')).toContain('बंद करें');
  });
});
