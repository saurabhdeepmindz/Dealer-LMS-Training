/**
 * @file    menu-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the menu address is a thin route: the menu page inside the customer shell with a back link to the home screen, no logic of its own.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { MenuPage } from '@/features/auth';
import MenuRoute from '@/app/(customer)/menu/page';
import { ROUTES } from '@/constants/addressMap';

const FILE = '../../../src/app/(customer)/menu/page.tsx';

describe('MenuRoute', () => {
  it('renders the menu page inside the customer shell', () => {
    const el = MenuRoute();
    expect(el.type).toBe(CustomerShell);
    expect((el.props as { children: { type: unknown } }).children.type).toBe(MenuPage);
  });
  it('gives the shell a back link to the home screen (HF-CUS-20 header)', () => {
    expect((MenuRoute().props as { backHref?: string }).backHref).toBe(ROUTES.home);
  });
  it('draws the shell and the menu rows with no mobile number', () => {
    const out = renderToStaticMarkup(MenuRoute());
    expect(out).toContain('class="cx-app"');
    expect(out).toContain('<h1 class="cx-title">Menu</h1>');
    expect(out).not.toMatch(/\d{10}/);
  });
  it('holds no logic and reads no personal detail', () => {
    const text = readFileSync(fileURLToPath(new URL(FILE, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client|sessionStore|searchParams/);
    expect(text.split('\n').filter((l) => l.trim() && !l.trim().startsWith('*') && !l.trim().startsWith('/*')).length).toBeLessThan(25);
  });
});
