/**
 * @file    StageCompletePage.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-02
 * @tc      TC-CUS03-011-J01 to J13, E01 to E13, C06, S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stage-complete screen in each of its states and in both languages: counts of seen tips, the guide message with the name as text, the three stages, the buttons, the quiz result, and the states loading, error and not complete.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { StageCompletePage } from '@/features/programme/components/StageCompletePage';
import { stageCompletionLoader } from '@/features/programme/hooks/useStageCompletion';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { CompletionRead, StageCompletion } from '@/features/programme/services/stage-completion.service';
import type { Programme } from '@/features/programme/types/programme.types';
import { stageTextHi } from '@/resources/hi/programme-stage';
import { LanguageStore } from '@/store/language.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { ApiError } from '@/lib/api-client';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const NAMES = ['Awareness', 'Education', 'Assessment'];
const stages = (...states: Array<'done' | 'open' | 'locked'>) => states.map((state, i) => ({ stageId: `s${i + 1}`, name: NAMES[i]!, state }));
const S1: StageCompletion = { stageId: 's1', order: 1, tipsSeen: 5, tipsTotal: 5, stages: stages('done', 'open', 'locked'), next: { kind: 'stage', stageId: 's2' } };
const S2: StageCompletion = { stageId: 's2', order: 2, tipsSeen: 3, tipsTotal: 4, stages: stages('done', 'done', 'open'), next: { kind: 'assessment', stageId: 's3' } };
const S3: StageCompletion = { stageId: 's3', order: 3, tipsSeen: 0, tipsTotal: 0, stages: stages('done', 'done', 'done'), next: { kind: 'result', stageId: 's3' }, result: { score: 8, passMark: 7, passed: true, total: 10 } };
const PROGRAMME = { stages: [{ stageId: 's2', name: 'Education', parts: [{ partId: 's2p1' }] }] } as unknown as Programme;

async function loaderOf<T>(read: () => Promise<T>): Promise<ReadLoader<T>> {
  const l = new ReadLoader<T>(read);
  await l.load();
  return l;
}

async function draw(summary: StageCompletion | 'loading' | 'error' | 'not-complete', language: 'en' | 'hi' = 'en', name = 'Amit Verma') {
  const completionLoader = summary === 'loading' ? new ReadLoader<CompletionRead>(() => new Promise(() => undefined))
    : summary === 'error' ? stageCompletionLoader('s1', { getCompletion: async () => { throw new ApiError(500, 'ERR', 'x'); } })
    : await loaderOf<CompletionRead>(async () => (summary === 'not-complete' ? { kind: 'not-complete' } : { kind: 'summary', summary }));
  if (summary === 'error') await completionLoader.load();
  const programmeLoader = await loaderOf(async () => PROGRAMME);
  return renderToStaticMarkup(
    <TenantProvider store={look}>
      <StageCompletePage stageId="s1" store={new LanguageStore(mem(), language)} completionLoader={completionLoader} programmeLoader={programmeLoader} session={{ read: () => ({ name, language, deviceKind: 'phone', idleSeconds: 1 }) }} />
    </TenantProvider>,
  );
}

describe('StageCompletePage: Awareness complete', () => {
  it('shows the stage, the seen tips, the guide message and the three stages', async () => {
    const out = await draw(S1);
    for (const words of ['Stage 1 complete', 'You have seen all 5 of 5 tips in Awareness.', 'Well done, Amit! You finished Awareness. Next, let us look at your own bike.', 'AI assistant', 'Done', 'Open now', 'Locked']) expect(out).toContain(words);
  });
  it('goes to the first lesson of the next stage, or back home', async () => {
    const out = await draw(S1);
    expect(out).toContain('href="/learn/s2/s2p1"');
    expect(out).toContain('Next: Education');
    expect(out).toContain('href="/home"');
    expect(out).toContain('Back to home');
  });
  it('draws the name as text and takes the first name from the answer when it is there', async () => {
    expect(await draw(S1, 'en', '<img> x')).not.toContain('<img>');
    expect(await draw({ ...S1, firstName: 'Asha' })).toContain('Well done, Asha!');
    expect(await draw(S1, 'en', '')).toContain('Well done! You finished Awareness.');
  });
  it('writes no style attribute', async () => {
    expect(await draw(S1)).not.toContain('style=');
  });
});

describe('StageCompletePage: Education and Assessment', () => {
  it('counts only the seen tips and opens the quiz placeholder', async () => {
    const out = await draw(S2);
    expect(out).toContain('You have seen 3 of 4 tips in Education.');
    expect(out).toContain('Now a short quiz.');
    expect(out).toContain('href="/coming-soon?feature=quiz"');
    expect(out).toContain('Next: Assessment');
  });
  it('shows the quiz result instead of the summary, with See my result', async () => {
    const out = await draw(S3);
    for (const words of ['Stage 3 complete', 'Quiz result: 8 out of 10', 'Pass mark 7 of 10', '80%', 'See my result']) expect(out).toContain(words);
    expect(out).not.toMatch(/You have seen|Well done|Back to home|cx-big-check/);
  });
  it('shows the score without a total when the answer has none', async () => {
    const out = await draw({ ...S3, result: { score: 8, passMark: 7, passed: true } });
    expect(out).toContain('Quiz result: 8<');
    expect(out).toContain('Pass mark 7<');
    expect(out).not.toContain('<circle');
  });
});

describe('TC-CUS03-011-J06 and J13', () => {
  it('J06: shows no points and no badges in any state', async () => {
    for (const s of [S1, S2, S3]) expect(await draw(s)).not.toMatch(/points|badge/i);
  });

  it('J13: a quiz not passed leaves the Assessment open, not done, and the result can still be opened', async () => {
    const out = await draw({ ...S3, stages: stages('done', 'done', 'open'), result: { score: 5, passMark: 7, passed: false, total: 10 } });
    expect(out).toContain('Quiz result: 5 out of 10');
    expect(out.match(/>Done</g)).toHaveLength(2);
    expect(out).toContain('Open now');
    expect(out).toContain('See my result');
  });
});

describe('StageCompletePage: other states and Hindi', () => {
  it('shows loading, then an error with a retry, and only a way home when not complete', async () => {
    expect(await draw('loading')).toContain('role="status"');
    expect(await draw('error')).toContain('Try again');
    const out = await draw('not-complete');
    expect(out).toContain('href="/home"');
    expect(out).not.toContain('Stage');
  });
  it('draws the screen words in Hindi', async () => {
    const out = await draw(S1, 'hi');
    for (const key of ['stage.home', 'stage.state.done', 'stage.state.locked']) expect(out).toContain(stageTextHi[key]);
  });
});
