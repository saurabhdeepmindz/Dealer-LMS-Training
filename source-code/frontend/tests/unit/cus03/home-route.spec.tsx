/**
 * @file    home-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the home address is a thin route: the home page inside the customer shell (with the menu button of the HF page and no back link), no logic of its own.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { HomePage } from '@/features/programme';
import HomeRoute from '@/app/(customer)/home/page';

const FILE = '../../../src/app/(customer)/home/page.tsx';

describe('HomeRoute', () => {
  it('renders the home page inside the customer shell', () => {
    const el = HomeRoute();
    expect(el.type).toBe(CustomerShell);
    expect((el.props as { children: { type: unknown } }).children.type).toBe(HomePage);
  });
  it('gives the shell no back link: home is the first screen after sign-in', () => {
    expect((HomeRoute().props as { backHref?: string }).backHref).toBeUndefined();
  });
  it('draws the shell and the home screen while the lists are read', () => {
    const out = renderToStaticMarkup(HomeRoute());
    expect(out).toContain('class="cx-app"');
    expect(out).toContain('Loading your stages');
  });
  it('holds no logic and reads no personal detail', () => {
    const text = readFileSync(fileURLToPath(new URL(FILE, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client|sessionStore|searchParams/);
    expect(text.split('\n').filter((l) => l.trim() && !l.trim().startsWith('*') && !l.trim().startsWith('/*')).length).toBeLessThan(25);
  });
});
