/**
 * @file    stage-complete-route.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-01
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the route reads the stage from the address and renders the screen inside the customer shell.
 */
import { CustomerShell } from '@/components/layout/CustomerShell';
import { StageCompletePage } from '@/features/programme';
import StageCompleteRoute from '@/app/(customer)/learn/[stage]/complete/page';

describe('StageCompleteRoute', () => {
  it('renders the stage-complete screen of the address inside the shell', async () => {
    const inner = (StageCompleteRoute({ params: Promise.resolve({ stage: 's2' }) }).props as { children: import('react').ReactElement }).children;
    const el = await (inner.type as (p: unknown) => Promise<import('react').ReactElement>)(inner.props);
    expect(el.type).toBe(CustomerShell);
    const page = (el.props as { children: import('react').ReactElement }).children;
    expect([page.type, (page.props as { stageId: string }).stageId]).toEqual([StageCompletePage, 's2']);
  });
});
