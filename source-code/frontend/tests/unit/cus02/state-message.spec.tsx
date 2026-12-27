/**
 * @file    state-message.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-02
 * @contract none
 * @hf      HF-CUS-23-error-offline-empty-and-slow-network-sta.html (cb-err-grid, cb-ecard, cb-bar, cb-map)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: one card for each of the six situations with the drawing's markup, the customer's language, no raw failure text;
 * a real screen asks for the one matching card. The stylesheet has the cb-* classes of the two drawings.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { StateMessage, StateCards, STATE_KINDS, stateFor } from '@/components/shared/StateMessage';
import { ApiError } from '@/lib/api-client';
import { ConnectionStatus } from '@/lib/connection-status';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const store = (l: 'en' | 'hi' = 'en') => new LanguageStore(mem(), l);
const one = (kind: (typeof STATE_KINDS)[number], extra: Record<string, unknown> = {}, l: 'en' | 'hi' = 'en') => renderToStaticMarkup(<StateMessage kind={kind} store={store(l)} {...extra} />);

describe('StateMessage cards (HF-CUS-23 main)', () => {
  it('TC-CUS02-010-J01 TC-CUS02-010-E01 has the six situations', () => {
    expect([...STATE_KINDS]).toEqual(['offline', 'server', 'empty', 'slow', 'codeFailed', 'blocked']);
  });
  it('TC-CUS02-010-J02 TC-CUS02-010-E02 offline: says answers are kept and has Try again', () => {
    const out = one('offline', { onAction: () => undefined });
    expect(out).toContain('class="cb-ecard"');
    expect(out).toContain('<div class="h">');
    expect(out).toContain('<span>You are offline</span>');
    expect(out).toContain('Your answers are kept and will be sent when you are back online.');
    expect(out).toContain('<button type="button" class="cx-btn sec">Try again</button>');
  });
  it('TC-CUS02-010-J07 TC-CUS02-010-E07 server: not the customer\'s fault, Try again', () => {
    const out = one('server');
    expect(out).toContain('Something went wrong on our side');
    expect(out).toContain('This is not your fault.');
    expect(out).toContain('Try again');
  });
  it('TC-CUS02-010-J04 TC-CUS02-010-E04 empty: says what to finish first and links to the lessons', () => {
    const out = one('empty');
    expect(out).toContain('Finish the Awareness stage');
    expect(out).toContain(`<a class="cx-btn sec" href="${ROUTES.home}">Go to the lessons</a>`);
  });
  it('TC-CUS02-010-J03 TC-CUS02-010-E03 slow: still trying, a progress bar and Keep waiting', () => {
    const out = one('slow');
    expect(out).toContain('<div class="cb-bar"><i></i></div>');
    expect(out).toContain('Keep waiting');
    expect(out).toContain('We are still trying.');
  });
  it('TC-CUS02-010-J05 TC-CUS02-010-E05 codeFailed: check the number, links to registration, and says nothing about an account', () => {
    const out = one('codeFailed');
    expect(out).toContain(`href="${ROUTES.register}">Check my number</a>`);
    expect(out).not.toMatch(/registered|account/i);
  });
  it('TC-CUS02-010-J06 TC-CUS02-010-E06 blocked: allow it in the phone settings, Type instead', () => {
    const out = one('blocked', { actionHref: '/ask' });
    expect(out).toContain('allow the microphone in your phone settings');
    expect(out).toContain('href="/ask">Type instead</a>');
  });
  it('TC-CUS02-010-J08 TC-CUS02-010-E08 shows only one card for a kind', () => {
    expect((one('offline').match(/cb-ecard/g) ?? []).length).toBe(1);
  });
  it('shows the Hindi text in Hindi', () => {
    for (const k of STATE_KINDS) expect(one(k, {}, 'hi')).toMatch(/[\u0900-\u097F]/);
    expect(one('offline', {}, 'hi')).not.toContain('You are offline');
  });
  it('a failure of the code call never shows the text the server sent', () => {
    expect(one('server', { detail: 'SELECT * FROM x /srv/app stack' })).not.toMatch(/SELECT|srv|stack/);
  });
});

describe('StateCards (the grid of all cards)', () => {
  it('TC-CUS02-010-J01 TC-CUS02-010-E01 draws every card once inside cb-err-grid', () => {
    const out = renderToStaticMarkup(<StateCards store={store()} />);
    expect(out.startsWith('<div class="cb-err-grid">')).toBe(true);
    expect((out.match(/class="cb-ecard"/g) ?? []).length).toBe(6);
  });
});

describe('TC-CUS02-010-J08 TC-CUS02-010-E08 stateFor (which card a real screen shows)', () => {
  const online = new ConnectionStatus({ isOnline: () => true, listen: () => () => undefined });
  const offline = new ConnectionStatus({ isOnline: () => false, listen: () => () => undefined });
  it('offline when the device is offline or the failure is a network failure', () => {
    expect(stateFor(new ApiError(500, 'X', 'm', []), offline)).toBe('offline');
    expect(stateFor(new ApiError(0, 'NETWORK_ERROR', 'm', []), online)).toBe('offline');
  });
  it('server for any other failure while online', () => {
    expect(stateFor(new ApiError(500, 'INTERNAL_ERROR', 'm', []), online)).toBe('server');
    expect(stateFor(undefined, online)).toBe('server');
  });
});

describe('stylesheet for the state pages (HF-CUS-22 and HF-CUS-23)', () => {
  const css = readFileSync(resolve(process.cwd(), 'src', 'styles', 'customer.css'), 'utf8');
  const hf = resolve(process.cwd(), '..', '..', 'docs', 'HF-Mockups', 'HighFidelity', '05-Customer');
  it('defines every cb-* and cx-* class the two drawings use', () => {
    const used = new Set<string>();
    for (const page of ['HF-CUS-22-session-ended.html', 'HF-CUS-23-error-offline-empty-and-slow-network-sta.html']) {
      const html = readFileSync(resolve(hf, page), 'utf8');
      for (const m of html.matchAll(/class="([^"]*)"/g)) for (const c of (m[1] ?? '').split(/\s+/)) if (/^c[bx]-/.test(c)) used.add(c);
    }
    expect([...used].filter((c) => !css.includes('.' + c))).toEqual([]);
  });
  it('writes no colour into the new rules', () => {
    expect(css.slice(css.indexOf('/* end of tokens */'))).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });
});
