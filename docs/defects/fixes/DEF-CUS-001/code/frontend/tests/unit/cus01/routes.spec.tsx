/**
 * @file    routes.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-01, ST-CUS01-008-FE-01, ST-CUS01-009-FE-01, ST-CUS01-010-FE-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each of the four routes reads the dealer token and the language from the address (never from storage), puts its
 * screen inside the customer shell with the right back link, and holds no logic of its own.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { CodePage, ConsentPage, RegisterPage, WelcomePage } from '@/features/auth';
import WelcomeRoute from '@/app/(public)/page';
import CodeRoute from '@/app/(public)/code/page';
import ConsentRoute from '@/app/(public)/consent/page';
import RegisterRoute from '@/app/(public)/register/page';
import { one } from '@/lib/search-param';

<mark class="fix">// @fix DEF-CUS-001
<del>type Route = (props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) => Promise<ReactElement>;</del>
type Route = (props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) => ReactElement;

/** The route draws <Suspense> around the part that reads the address: this returns what that part draws (DEF-CUS-001). */
async function content(route: Route, props: Parameters<Route>[0]): Promise<ReactElement> {
  const inner = (route(props).props as { children: ReactElement }).children;
  return (inner.type as (p: unknown) => Promise<ReactElement>)(inner.props);
}
</mark>
const ROUTES: Array<[string, Route, unknown, string | undefined, string]> = [
  ['welcome', WelcomeRoute as Route, WelcomePage, undefined, '../../../src/app/(public)/page.tsx'],
  ['register', RegisterRoute as Route, RegisterPage, '/?dealerToken=tok&lang=hi', '../../../src/app/(public)/register/page.tsx'],
  ['consent', ConsentRoute as Route, ConsentPage, '/register?dealerToken=tok&lang=hi', '../../../src/app/(public)/consent/page.tsx'],
  ['code', CodeRoute as Route, CodePage, '/register?dealerToken=tok&lang=hi', '../../../src/app/(public)/code/page.tsx'],
];
const params = (o: Record<string, string | string[] | undefined>) => ({ searchParams: Promise.resolve(o) });

describe.each(ROUTES)('route %s', (_name, Route, Page, backHref, file) => {
  it('renders its screen inside the customer shell with the dealer token and the language of the address', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const el = await Route(params({ dealerToken: 'tok', lang: 'hi' }));</del>
    const el = await content(Route, params({ dealerToken: 'tok', lang: 'hi' }));
</mark>
    expect(el.type).toBe(CustomerShell);
    const child = (el.props as { children: ReactElement }).children;
    expect(child.type).toBe(Page);
    expect(child.props).toMatchObject({ dealerToken: 'tok', lang: 'hi' });
  });

  it('gives the shell the back link of the screen before it', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const el = await Route(params({ dealerToken: 'tok', lang: 'hi' }));</del>
    const el = await content(Route, params({ dealerToken: 'tok', lang: 'hi' }));
</mark>
    expect((el.props as { backHref?: string }).backHref).toBe(backHref);
  });

  it('takes the first value when a name comes twice and nothing when it is missing', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const twice = await Route(params({ dealerToken: ['a', 'b'], lang: undefined }));</del>
    const twice = await content(Route, params({ dealerToken: ['a', 'b'], lang: undefined }));
</mark>
    expect(((twice.props as { children: ReactElement }).children.props as { dealerToken?: string; lang?: string })).toMatchObject({ dealerToken: 'a', lang: undefined });
<mark class="fix">// @fix DEF-CUS-001
<del>    const none = await Route(params({}));</del>
    const none = await content(Route, params({}));
</mark>
    expect(((none.props as { children: ReactElement }).children.props as { dealerToken?: string }).dealerToken).toBeUndefined();
  });

  it('draws the shell and the first state of the screen', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const out = renderToStaticMarkup(await Route(params({ dealerToken: 'tok', lang: 'en' })));</del>
    const out = renderToStaticMarkup(await content(Route, params({ dealerToken: 'tok', lang: 'en' })));
</mark>
    expect(out).toContain('class="cx-app"');
    expect(out).toContain('class="cx-head"');
  });

  it('holds no logic: a server component of a few lines with no hook, no storage and no call', () => {
    const text = readFileSync(fileURLToPath(new URL(file, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client/);
    expect(text.split('\n').filter((l) => l.trim() && !l.trim().startsWith('*') && !l.trim().startsWith('/*')).length).toBeLessThan(25);
  });
});

describe('one', () => {
  it('gives one text, the first of a list, or nothing', () => {
    expect(one('a')).toBe('a');
    expect(one(['a', 'b'])).toBe('a');
    expect(one([])).toBeUndefined();
    expect(one(undefined)).toBeUndefined();
  });

  it('passes text with markup on unchanged as text (the screens show it as plain text)', async () => {
    const el = await WelcomeRoute(params({ dealerToken: '"><script>1</script>' }) as never);
    expect(renderToStaticMarkup(el)).not.toContain('<script>');
  });
});
