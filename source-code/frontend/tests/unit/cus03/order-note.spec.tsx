/**
 * @file    order-note.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-07
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the note "Stages open in order." is drawn in the cx-note markup of the HF page, from the language files, in English and Hindi.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { OrderNote } from '@/features/programme/components/OrderNote';
import { LanguageStore } from '@/store/language.store';
import { homeTextHi } from '@/resources/hi/programme-home';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const store = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const FILE = 'HF-CUS-05-home-the-three-stages.html';

describe('OrderNote', () => {
  it('draws the note of the HF page in a cx-note paragraph', () => {
    const out = renderToStaticMarkup(<OrderNote store={store('en')} />);
    expect(out).toBe('<p class="cx-note">Stages open in order.</p>');
    expect(hfView(FILE, 'main')).toContain('<p class="cx-note">Stages open in order.');
  });
  it('draws the same note in Hindi from the Hindi file', () => {
    expect(renderToStaticMarkup(<OrderNote store={store('hi')} />)).toBe(`<p class="cx-note">${homeTextHi['home.order.note']}</p>`);
  });
  it('holds no stage name and no link', () => {
    const out = renderToStaticMarkup(<OrderNote store={store('en')} />);
    expect(out).not.toMatch(/<a |Awareness|Education|Assessment/);
  });
});
