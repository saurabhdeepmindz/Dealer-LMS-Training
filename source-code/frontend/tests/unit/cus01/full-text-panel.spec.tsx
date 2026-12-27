/**
 * @file    full-text-panel.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-009
 * @subtask ST-CUS01-009-FE-04
 * @contract API-AUTH-08
 * @hf      HF-CUS-03-consent.html (cx-link ft, cx-card; states main, hindi-text, full-text-failed-to-load)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Read the full text loads the text only when tapped; if it cannot be loaded a message with Try again and Back to
 * registration shows and the short version above stays usable.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { FullTextPanel, loadFullText } from '@/features/auth/components/FullTextPanel';
import { LanguageStore } from '@/store/language.store';
import type { ConsentNotice } from '@/features/auth/types/auth.types';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const NOTICE = (fullText: string): ConsentNotice => ({ noticeVersion: 'v1', language: 'en', summary: 's', choices: [], neverKept: 'n', fullText });
const html = (props: Partial<Parameters<typeof FullTextPanel>[0]> = {}, lang: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<FullTextPanel language={lang} backHref="/register?dealerToken=t" store={new LanguageStore(memory(), lang)} {...props} />);

describe('FullTextPanel markup', () => {
  it('shows only the link Read the full text before the tap', () => {
    const out = html();
    expect(out).toContain('Read the full text');
    expect(out).not.toContain('cx-card');
    expect(out).toContain('aria-expanded="false"');
  });

  it('shows the text in a card with the link Hide the full text once open, paragraph by paragraph', () => {
    const out = html({ initial: { status: 'open', text: 'What we keep\n\nWhy we keep it' } });
    expect(out).toContain('Hide the full text');
    expect(out).toContain('aria-expanded="true"');
    expect(out).toContain('class="cx-card"');
    expect(out.match(/<p /g)).toHaveLength(2);
  });

  it('shows a text with markup as plain text', () => {
    const out = html({ initial: { status: 'open', text: '<img src=x onerror=alert(1)>' } });
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });

  it('shows the failed message with Try again and Back to registration (full-text-failed-to-load)', () => {
    const out = html({ initial: { status: 'failed' } });
    expect(out).toContain('cx-alert err');
    expect(out).toContain('The full text did not load.');
    expect(out).toContain('Check your signal and try again. The short version above still applies.');
    expect(out).toContain('Try again');
    expect(out).toContain('Hide the full text');
    expect(out).toContain('aria-expanded="true"');
    expect(out).toContain('href="/register?dealerToken=t"');
    expect(out).toContain('Back to registration');
  });

  it('offers only Try again when no back address is given (the consent screen has its own button)', () => {
    const out = html({ initial: { status: 'failed' }, backHref: undefined });
    expect(out).toContain('Try again');
    expect(out).not.toContain('Back to registration');
  });

  it('shows a loading state as the link disabled', () => {
    const out = html({ initial: { status: 'loading' } });
    expect(out).toContain('aria-busy="true"');
  });

  it('shows the Hindi link text in Hindi', () => {
    expect(html({}, 'hi')).not.toContain('Read the full text');
  });
});

describe('loadFullText', () => {
  it('loads the text on the tap in the language', async () => {
    const notice = vi.fn(async () => NOTICE('The text'));
    await expect(loadFullText({ notice }, 'hi')).resolves.toEqual({ status: 'open', text: 'The text' });
    expect(notice).toHaveBeenCalledWith('hi');
  });

  it('gives failed when the call fails, without the server text', async () => {
    await expect(loadFullText({ notice: async () => { throw new ApiError(0, 'NETWORK_ERROR', 'trace'); } }, 'en')).resolves.toEqual({ status: 'failed' });
  });

  it('gives failed when the answer has no text', async () => {
    await expect(loadFullText({ notice: async () => NOTICE('   ') }, 'en')).resolves.toEqual({ status: 'failed' });
  });

  it('sends one call for a double tap', async () => {
    let n = 0;
    const api = { notice: () => { n++; return new Promise<ConsentNotice>((r) => setTimeout(() => r(NOTICE('t')), 5)); } };
    const [a, b] = await Promise.all([loadFullText(api, 'en'), loadFullText(api, 'en')]);
    expect(a).toEqual(b);
    expect(n).toBe(1);
  });
});
