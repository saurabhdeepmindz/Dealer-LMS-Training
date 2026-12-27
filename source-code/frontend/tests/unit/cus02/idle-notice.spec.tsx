/**
 * @file    idle-notice.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-008
 * @subtask ST-CUS02-008-FE-02
 * @tc      supporting (no case id of its own); markup of HF-CUS-21
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the notice draws the HF cb-over with a neutral dimmed copy and the cb-dlg alertdialog: heading, text, a counter (red in the last 5 seconds) and the two choices, in English and Hindi, and says nothing personal.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { IdleNotice } from '@/components/layout/IdleNotice';
import { idleTextEn } from '@/resources/en/idle';
import { idleTextHi } from '@/resources/hi/idle';
import { LanguageStore } from '@/store/language.store';
import { expectLikeHf, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const store = (l: 'en' | 'hi' = 'en') => new LanguageStore(mem(), l);
const noop = () => undefined;
const draw = (remaining: number, l: 'en' | 'hi' = 'en', red = remaining <= 5) => renderToStaticMarkup(<IdleNotice remaining={remaining} red={red} onStay={noop} onExit={noop} store={store(l)} />);

describe('IdleNotice markup (HF-CUS-21)', () => {
  it('is cb-over with a dimmed copy (cb-ghost) and cb-scrim holding the cb-dlg alertdialog', () => {
    const out = draw(20);
    expect(out).toContain('<div class="cb-over">');
    expect(out).toContain('<div class="cb-ghost" aria-hidden="true">');
    expect(out).toContain('<div class="cb-scrim">');
    expect(out).toContain('<div class="cb-dlg" role="alertdialog" aria-modal="true" aria-label="Are you still there?">');
  });
  it('shows the heading, the text, the counter and the two choices', () => {
    const out = draw(20);
    expect(out).toContain('<h2>Are you still there?</h2>');
    expect(out).toContain('<p>This session will end soon to keep your details safe.</p>');
    expect(out).toContain('<span class="cdn">20</span><small> s</small>');
    expect(out).toContain('<button type="button" class="cx-btn">I am still here</button>');
    expect(out).toContain('<button type="button" class="cx-btn sec">Exit session</button>');
  });
  it('the counter is red in the last 5 seconds and not before', () => {
    expect(draw(6)).toContain('<div class="cb-count-n">');
    expect(draw(5)).toContain('<div class="cb-count-n red">');
    expect(draw(1)).toContain('<span class="cdn">1</span>');
  });
  it('shows Hindi heading, choices and counter text', () => {
    const out = draw(12, 'hi');
    for (const text of ['क्या आप वहाँ हैं?', 'आपके विवरण सुरक्षित रखने के लिए यह सत्र जल्द ही समाप्त हो जाएगा।', ' सेकंड</small>', 'मैं यहीं हूँ', 'सत्र समाप्त करें']) expect(out, text).toContain(text);
  });
  it('is read out to screen readers at 10 and 5 seconds only', () => {
    expect(draw(10)).toContain('role="status">10 seconds left');
    expect(draw(5)).toContain('role="status">5 seconds left');
    expect(draw(9)).not.toContain('role="status"');
    expect(draw(20)).not.toContain('role="status"');
  });
  it('shows no personal detail: the dimmed copy is neutral shapes, no text', () => {
    const ghost = draw(20).split('<div class="cb-scrim">')[0]!;
    expect(ghost.replace(/<[^>]+>/g, '').trim()).toBe('');
  });
  it('a bad number shows 0 and never NaN', () => {
    expect(draw(Number.NaN)).toContain('<span class="cdn">0</span>');
  });
  it('has the same keys and holes in both languages', () => {
    expect(Object.keys(idleTextHi).sort()).toEqual(Object.keys(idleTextEn).sort());
    for (const [k, v] of Object.entries(idleTextHi)) expect(v, k).toMatch(/[\u0900-\u097F]/);
  });
});

describe('UX-CUS-21: same classes and texts as HF-CUS-21', () => {
  const ignore = { classes: [/^cx-note$/, /^cx-ref$/, /^cx-title$/, /^cx-body$/], texts: [/^Hazard scenarios$/, /After 90 seconds without a touch/, /^K-D4$/] };
  it('main (20 seconds)', () => expectLikeHf(draw(20), 'HF-CUS-21-are-you-still-there.html', 'main', ignore));
  it('counter in the last 5 seconds is red', () => {
    const out = draw(4);
    expect(out).toContain('cb-count-n red');
    expectLikeHf(out.replace('>4<', '>20<'), 'HF-CUS-21-are-you-still-there.html', 'counter-in-the-last-5-seconds-red', { ...ignore, classes: [...ignore.classes] });
  });
  it('hindi-text: every data-hi text of the HF page is in the Hindi markup', () => {
    const out = draw(20, 'hi');
    const hi = [...hfView('HF-CUS-21-are-you-still-there.html', 'main').matchAll(/data-hi="([^"]+)"/g)].map((m) => m[1]!);
    expect(hi.length).toBe(5);
    for (const t of hi) expect(out, t).toContain(t);
  });
});
