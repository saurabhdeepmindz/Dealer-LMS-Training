/**
 * @file    ended-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-009
 * @subtask ST-CUS02-009-FE-01
 * @contract none
 * @hf      HF-CUS-22-session-ended.html
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the ended address is a thin route: it draws the session-ended page inside the customer shell, reads no personal
 * detail, and holds no logic.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { SessionEndedPage } from '@/features/auth';
import EndedRoute from '@/app/(customer)/ended/page';

const FILE = '../../../src/app/(customer)/ended/page.tsx';

describe('EndedRoute', () => {
  it('renders the session-ended page inside the customer shell', () => {
    const el = EndedRoute();
    expect(el.type).toBe(CustomerShell);
    const child = (el.props as { children: { type: unknown } }).children;
    expect(child.type).toBe(SessionEndedPage);
  });
  it('gives the shell no back link (nothing earlier may be shown)', () => {
    expect((EndedRoute().props as { backHref?: string }).backHref).toBeUndefined();
  });
  it('draws the shell and the quiet first state', () => {
    const out = renderToStaticMarkup(EndedRoute());
    expect(out).toContain('class="cx-app"');
    expect(out).toContain('class="cx-head"');
    expect(out).not.toMatch(/\d{10}/);
  });
  it('holds no logic and reads no personal detail', () => {
    const text = readFileSync(fileURLToPath(new URL(FILE, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client|sessionStore|searchParams/);
    expect(text.split('\n').filter((l) => l.trim() && !l.trim().startsWith('*') && !l.trim().startsWith('/*')).length).toBeLessThan(25);
  });
});
