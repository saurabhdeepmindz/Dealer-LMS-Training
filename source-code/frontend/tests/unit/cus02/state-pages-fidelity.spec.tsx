/**
 * @file    state-pages-fidelity.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-009, US-CUS02-010
 * @subtask UX fidelity of S10 (closing task, no card)
 * @hf      HF-CUS-22-session-ended.html, HF-CUS-23-error-offline-empty-and-slow-network-sta.html
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the markup the screens draw uses the same classes, in the same tags, as the high-fidelity pages for every state;
 * the design notes of the drawing (cx-note, cx-ref) are not part of the customer screen. The pixel comparison is not run (no browser).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SessionEndedView } from '@/features/auth/components/SessionEndedPage';
import { StateCards } from '@/components/shared/StateMessage';
import { LanguageStore } from '@/store/language.store';

const HF = resolve(process.cwd(), '..', '..', 'docs', 'HF-Mockups', 'HighFidelity', '05-Customer');
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const store = () => new LanguageStore(mem(), 'en');
const NOTES = new Set(['cx-note', 'cx-ref']);

function view(file: string, name: string): string {
  const html = readFileSync(resolve(HF, file), 'utf8');
  const start = html.indexOf(`<div data-view="${name}"`);
  const rest = html.slice(start + 10);
  const next = rest.search(/<div data-view="|<\/main>/);
  return html.slice(start, start + 10 + (next < 0 ? rest.length : next));
}
const classes = (markup: string): string[] => [...new Set([...markup.matchAll(/class="([^"]*)"/g)].flatMap((m) => (m[1] ?? '').split(/\s+/)).filter((c) => c && !NOTES.has(c)))].sort();
const tags = (markup: string): string[] => [...new Set([...markup.matchAll(/<([a-z0-9]+)[\s>]/g)].map((m) => m[1] as string).filter((t) => t !== 'svg' && t !== 'path' && t !== 'circle'))].sort();

describe('HF-CUS-22 session ended', () => {
  const CASES: Array<[string, string, { kiosk: boolean; showBar: boolean; showComeBack: boolean; remaining: number }]> = [
    ['main', 'main', { kiosk: false, showBar: false, showComeBack: false, remaining: 0 }],
    ['kiosk-with-automatic-return', 'kiosk', { kiosk: true, showBar: true, showComeBack: false, remaining: 10 }],
    ['phone-with-a-come-back-any-time-line', 'phone', { kiosk: false, showBar: false, showComeBack: true, remaining: 0 }],
  ];
  it.each(CASES)('state %s (%s) uses the classes and the tags of the drawing', (name, _label, state) => {
    const hf = view('HF-CUS-22-session-ended.html', name);
    const mine = renderToStaticMarkup(<SessionEndedView state={state} name="Amit" store={store()} />);
    expect(classes(mine)).toEqual(classes(hf));
    expect(tags(mine)).toEqual(tags(hf));
  });
  it('has the texts of the drawing in the kiosk state', () => {
    const mine = renderToStaticMarkup(<SessionEndedView state={{ kiosk: true, showBar: true, showComeBack: false, remaining: 10 }} name="Amit" store={store()} />);
    for (const text of ['Your session has ended', 'Thank you, Amit. Your progress is saved. Your details are no longer shown on this screen.', 'Returning to the start in 10 seconds', 'Start again']) expect(mine).toContain(text);
  });
});

describe('HF-CUS-23 messages', () => {
  it('the card grid uses the classes and the tags of the drawing, and the same six texts', () => {
    const hf = view('HF-CUS-23-error-offline-empty-and-slow-network-sta.html', 'main');
    const grid = hf.slice(hf.indexOf('<div class="cb-err-grid">'));
    const gridOnly = grid.slice(0, grid.indexOf('</div></div></div>') + 6);
    const mine = renderToStaticMarkup(<StateCards store={store()} />);
    expect(classes(mine)).toEqual(classes(gridOnly));
    const texts = (m: string) => [...m.matchAll(/<(?:span|p|button|a)[^>]*>([^<]+)</g)].map((x) => (x[1] ?? '').trim()).filter(Boolean);
    expect(texts(mine)).toEqual(texts(gridOnly));
  });
});
