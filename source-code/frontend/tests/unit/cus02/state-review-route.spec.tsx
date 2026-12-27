/**
 * @file    state-review-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-01
 * @contract none
 * @hf      HF-CUS-23-error-offline-empty-and-slow-network-sta.html (main, each-card-is-a-state-of-a-real-screen)
 * @testcase TC-CUS02-010-J01..J08, TC-CUS02-010-E01..E08 (as component tests; no browser)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the review address draws every card of the drawing once with fixed sample data, and the map of where each card is
 * shown; it is not part of the customer build.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import StateReviewRoute from '@/app/review/states/page';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { StateReview } from '@/components/shared/StateReview';
import { LanguageStore } from '@/store/language.store';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const html = (l: 'en' | 'hi' = 'en') => renderToStaticMarkup(<StateReview store={new LanguageStore(mem(), l)} />);
const FILE = '../../../src/app/review/states/page.tsx';

describe('main view (J01 to J04 / E01 to E04)', () => {
  it('has the title and the line under it', () => {
    const out = html();
    expect(out).toContain('<h1 class="cx-title">Messages the customer can see</h1>');
    expect(out).toContain('One card for each situation.');
  });
  it('TC-CUS02-010-J01 TC-CUS02-010-E01 draws the six cards once each in cb-err-grid', () => {
    const out = html();
    expect(out).toContain('class="cb-err-grid"');
    for (const title of ['You are offline', 'Something went wrong on our side', 'Nothing here yet', 'This is taking longer than usual', 'We could not send the code', 'Microphone or camera is blocked']) {
      expect(out.split(`<span>${title}</span>`).length - 1, title).toBe(1);
    }
  });
  it('has the progress bar only on the slow card', () => {
    expect(html().split('class="cb-bar"').length - 1).toBe(1);
  });
  it('uses fixed sample text, no real customer data, no script', () => {
    const out = html();
    expect(out).not.toMatch(/<script|\d{10}|Amit/);
  });
});

describe('each card is a state of a real screen (J05 to J08 / E05 to E08)', () => {
  it('TC-CUS02-010-J08 TC-CUS02-010-E08 lists a row for each card in cb-map with where it is shown', () => {
    const out = html();
    expect(out).toContain('class="cb-map"');
    expect((out.match(/class="cx-row"/g) ?? []).length).toBe(6);
    expect(out).toContain('Shown on: Quiz question');
    expect(out).toContain('Shown on: Registration');
  });
  it('says where a screen has no state of its own yet', () => {
    expect(html()).toContain('Where a real screen has no state of its own yet');
  });
  it('shows Hindi in Hindi', () => {
    const out = html('hi');
    expect(out).not.toContain('You are offline');
    expect(out).toMatch(/[\u0900-\u097F]/);
  });
});

describe('StateReviewRoute', () => {
  const old = process.env.REVIEW_BUILD;
  afterEach(() => { if (old === undefined) delete process.env.REVIEW_BUILD; else process.env.REVIEW_BUILD = old; });
  it('draws the review page in the customer shell in the review build', () => {
    process.env.REVIEW_BUILD = 'true';
    const el = StateReviewRoute();
    expect(el.type).toBe(CustomerShell);
    expect((el.props as { children: { type: unknown } }).children.type).toBe(StateReview);
  });
  it('is not in the customer build: it answers not found', () => {
    delete process.env.REVIEW_BUILD;
    expect(() => StateReviewRoute()).toThrow();
    process.env.REVIEW_BUILD = 'false';
    expect(() => StateReviewRoute()).toThrow();
  });
  it('holds no hook, no storage and no call', () => {
    const text = readFileSync(fileURLToPath(new URL(FILE, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client/);
  });
});
