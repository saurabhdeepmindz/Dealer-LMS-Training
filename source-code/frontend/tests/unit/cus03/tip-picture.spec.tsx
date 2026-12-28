/**
 * @file    tip-picture.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-03
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the picture of a tip is drawn as the HF page shows it: the caption and the 'AI-generated picture' label only when the flag is set, the alternative text of the content on every picture, the slow-to-load state with its skeleton and its note, English and Hindi, and the picture status moves from loading to slow to loaded or failed.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TipPicture, type TipPictureProps } from '@/features/programme/components/TipPicture';
import { nextPictureStatus } from '@/features/programme/utils/picture-status';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView } from '../cus01/support/hf';

const FILE = 'HF-CUS-06-lesson-tip-awareness.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const draw = (p: Partial<TipPictureProps> = {}, l: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<TipPicture address="/media/p1.png" alt="Rider crouching to check the front tyre" aiGenerated status="loading" store={lang(l)} {...p} />);

describe('TipPicture main (HF-CUS-06 main)', () => {
  it('draws the picture box, the caption with the alternative text and the AI label with the classes of the HF page', () => {
    const html = draw();
    const hf = new Set(classNames(hfView(FILE, 'main')));
    for (const c of ['cx-pic', 'cap', 'tag']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('Picture: Rider crouching to check the front tyre');
    expect(html).toContain('AI-generated picture');
  });
  it('gives the real picture its alternative text from the content version', () => {
    const html = draw();
    expect(html).toContain('<img');
    expect(html).toContain('src="/media/p1.png"');
    expect(html).toContain('alt="Rider crouching to check the front tyre"');
  });
  it('shows no AI label when the picture was not made by AI', () => {
    const html = draw({ aiGenerated: false });
    expect(html).not.toContain('AI-generated picture');
    expect(classNames(html)).not.toContain('tag');
  });
  it('has an empty alternative text (not a missing one) when the content gives none', () => {
    expect(draw({ alt: null })).toContain('alt=""');
  });
  it('shows the picture itself once it has loaded, with the label, and no caption', () => {
    const html = draw({ status: 'loaded' });
    expect(html).toContain('AI-generated picture');
    expect(classNames(html)).not.toContain('cap');
    expect(html).not.toContain('hidden');
  });
  it('keeps the caption and no picture when the picture failed to load', () => {
    const html = draw({ status: 'failed' });
    expect(html).not.toContain('<img');
    expect(html).toContain('Picture: Rider crouching');
  });
  it('shows a caption box only when there is no address but there is a text, and nothing when there is neither', () => {
    const html = draw({ address: null });
    expect(html).not.toContain('<img');
    expect(html).toContain('Picture: Rider crouching');
    expect(draw({ address: null, alt: null })).toBe('');
  });
});

describe('TipPicture slow to load (HF-CUS-06 picture-slow-to-load)', () => {
  it('draws the busy box with the skeleton and the loading note, as the HF page does', () => {
    const html = draw({ status: 'slow' });
    const hf = new Set(classNames(hfView(FILE, 'picture-slow-to-load')));
    for (const c of ['cx-pic', 'slow', 'cx-skel', 'cap']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('Picture is loading, slow network. The tip and the audio are ready.');
    expect(html).not.toContain('AI-generated picture');
  });
  it('keeps the picture on its way in the page (hidden) so it can still arrive', () => {
    const html = draw({ status: 'slow' });
    expect(html).toContain('<img');
    expect(html).toContain('hidden');
  });
});

describe('TipPicture Hindi (HF-CUS-06 hindi-text)', () => {
  it('draws the caption and the label in Hindi', () => {
    const html = draw({ alt: 'सामने के टायर की जाँच करता सवार' }, 'hi');
    expect(html).toContain('तस्वीर: सामने के टायर की जाँच करता सवार');
    expect(html).toContain('AI से बनी तस्वीर');
    expect(draw({ status: 'slow' }, 'hi')).toContain('तस्वीर लोड हो रही है');
  });
});

describe('TipPicture shows content as text', () => {
  it('writes the alternative text as plain text, so markup in it does not run', () => {
    const html = draw({ alt: '<script>alert(1)</script> Tyre' });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('nextPictureStatus', () => {
  it('goes from loading to slow when the time is up, and to loaded or failed when the picture says so', () => {
    expect(nextPictureStatus('loading', 'timeout')).toBe('slow');
    expect(nextPictureStatus('loading', 'loaded')).toBe('loaded');
    expect(nextPictureStatus('slow', 'loaded')).toBe('loaded');
    expect(nextPictureStatus('loading', 'error')).toBe('failed');
    expect(nextPictureStatus('slow', 'error')).toBe('failed');
  });
  it('stays loaded or failed once it is there', () => {
    for (const e of ['timeout', 'loaded', 'error'] as const) {
      expect(nextPictureStatus('loaded', e)).toBe('loaded');
      expect(nextPictureStatus('failed', e)).toBe('failed');
    }
  });
});
