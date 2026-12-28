/**
 * @file    lesson-tip-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-01
 * @tc      TC-CUS03-009-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the lesson address (/learn/<stage>/<lesson>) is a thin route: it reads the stage and the lesson from the address and draws the tip page inside the customer shell, with the back arrow
 * to the home screen. It holds no logic. A lesson of a stage that is not unlocked is refused by the server and the page shows the home screen and no tip text.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { LessonTipPage } from '@/features/programme';
import LessonTipRoute from '@/app/(customer)/learn/[stage]/[lesson]/page';
import { lessonLoader } from '@/features/programme/hooks/useLesson';
import { ApiError } from '@/lib/api-client';
import { ROUTES } from '@/constants/addressMap';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';

const FILE = '../../../src/app/(customer)/learn/[stage]/[lesson]/page.tsx';
const params = (stage: string, lesson: string) => ({ params: Promise.resolve({ stage, lesson }) });
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });

<mark class="fix">// @fix DEF-CUS-001
/** The route draws <Suspense> around the part that reads the address: this returns what that part draws (DEF-CUS-001). */
async function content(props: Parameters<typeof LessonTipRoute>[0]) {
  const inner = (LessonTipRoute(props).props as { children: import('react').ReactElement }).children;
  return (inner.type as (p: unknown) => Promise<import('react').ReactElement>)(inner.props);
}

</mark>
describe('LessonTipRoute', () => {
  it('reads the stage and the lesson from the address and renders the tip page inside the customer shell', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const el = await LessonTipRoute(params('a', 'a1'));</del>
    const el = await content(params('a', 'a1'));
</mark>
    expect(el.type).toBe(CustomerShell);
    const page = (el.props as { children: { type: unknown; props: Record<string, unknown> } }).children;
    expect(page.type).toBe(LessonTipPage);
    expect([page.props.stageId, page.props.lessonId]).toEqual(['a', 'a1']);
  });
  it('gives the shell the back arrow to the home screen', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    expect(((await LessonTipRoute(params('a', 'a1'))).props as { backHref?: string }).backHref).toBe(ROUTES.home);</del>
    expect(((await content(params('a', 'a1'))).props as { backHref?: string }).backHref).toBe(ROUTES.home);
</mark>
  });
  it('draws the shell and the loading line while the lesson is read', async () => {
<mark class="fix">// @fix DEF-CUS-001
<del>    const out = renderToStaticMarkup(await LessonTipRoute(params('a', 'a1')));</del>
    const out = renderToStaticMarkup(await content(params('a', 'a1')));
</mark>
    expect(out).toContain('class="cx-app"');
    expect(out).toContain('Your tip is loading');
  });
  it('holds no logic and reads no personal detail', () => {
    const text = readFileSync(fileURLToPath(new URL(FILE, import.meta.url)), 'utf8');
    expect(text).not.toContain("'use client'");
    expect(text).not.toMatch(/use(State|Effect|Ref|Memo)|localStorage|sessionStorage|fetch\(|api-client|sessionStore|searchParams/);
    expect(text.split('\n').filter((l) => l.trim() && !l.trim().startsWith('*') && !l.trim().startsWith('/*')).length).toBeLessThan(25);
  });
});

describe('TC-CUS03-009-S01 a lesson of a stage that is not unlocked', () => {
  it('TC-CUS03-009-S01 the refusal of the server (403 or 404) shows the home screen link and no tip text, and the refusal is not explained', async () => {
    for (const status of [403, 404]) {
      const l = lessonLoader({ getLesson: async () => { throw new ApiError(status, 'STAGE_LOCKED', 'The stage is locked by the rule: finish stage one'); } }, { lessonId: 'a2' });
      await l.load();
      const out = renderToStaticMarkup(
        <TenantProvider store={look}><LessonTipPage stageId="b" lessonId="a2" store={new LanguageStore(mem(), 'en')} lessonLoader={l} guide={new GuideCardStore()} /></TenantProvider>,
      );
      expect(out).toContain(`href="${ROUTES.home}"`);
      expect(out).not.toContain('cx-title');
      expect(out).not.toContain('cx-pic');
      expect(out).not.toContain('locked');
      expect(out).not.toContain('finish stage one');
    }
  });
});
