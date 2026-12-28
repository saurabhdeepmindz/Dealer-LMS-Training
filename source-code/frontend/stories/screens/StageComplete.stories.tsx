/**
 * @file    StageComplete.stories.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the stage-complete screen in the states of its mock-up, with the row and the mark it is made of.
 * @hf      HF-CUS-08
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StageCompletePage } from '@/features/programme/components/StageCompletePage';
import { CompletionMark } from '@/features/programme/components/CompletionMark';
import { StageSummaryRow } from '@/features/programme/components/StageSummaryRow';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { CompletionRead, StageCompletion } from '@/features/programme/services/stage-completion.service';
import type { Programme } from '@/features/programme/types/programme.types';
import { Frame, HINDI, SCREEN, SESSION, noop } from './screen-data';

const meta = { title: 'screens/CUS-08 Stage complete', parameters: SCREEN } satisfies Meta;
export default meta;

const NAMES = ['Awareness', 'Education', 'Assessment'];
const stages = (...states: Array<'done' | 'open' | 'locked'>) => states.map((state, i) => ({ stageId: `s${i + 1}`, name: NAMES[i]!, state }));
const AWARENESS: StageCompletion = { stageId: 's1', order: 1, tipsSeen: 5, tipsTotal: 5, stages: stages('done', 'open', 'locked'), next: { kind: 'stage', stageId: 's2' } };
const EDUCATION: StageCompletion = { stageId: 's2', order: 2, tipsSeen: 4, tipsTotal: 4, stages: stages('done', 'done', 'open'), next: { kind: 'assessment', stageId: 's3' } };
const ASSESSMENT: StageCompletion = { stageId: 's3', order: 3, tipsSeen: 4, tipsTotal: 4, stages: stages('done', 'done', 'done'), next: { kind: 'result', stageId: 's3' }, result: { score: 8, passMark: 7, passed: true, total: 10 } };
const PROGRAMME = { version: 1, unlockInOrder: true, modules: [], stages: [{ stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [{ partId: 's2p1', name: 'Family story', order: 1 }] }] } as Programme;

// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (summary: StageCompletion) => () => (
  <Frame back>
    <StageCompletePage
      stageId={summary.stageId} navigate={noop} session={SESSION}
      completionLoader={new ReadLoader<CompletionRead>(async () => ({ kind: 'summary', summary }))}
      programmeLoader={new ReadLoader<Programme>(async () => PROGRAMME)}
    />
  </Frame>
);

export const Awareness: StoryObj = { name: '08 awareness-complete', render: draw(AWARENESS) };
export const Education: StoryObj = { name: '08 education-complete', render: draw(EDUCATION) };
export const Assessment: StoryObj = { name: '08 assessment-complete-shown-with-the-result-instead', render: draw(ASSESSMENT) };
export const Hindi: StoryObj = { name: '08 hindi-text', parameters: HINDI, render: draw(AWARENESS) };
export const Rows: StoryObj = {
  name: '08 stage rows: done, open now, locked',
  render: () => (
    <Frame>
      <div className="cx-body" data-s="col g10">
        <StageSummaryRow number={1} name="Awareness" state="done" />
        <StageSummaryRow number={2} name="Education" state="open" />
        <StageSummaryRow number={3} name="Assessment" state="locked" />
      </div>
    </Frame>
  ),
};
export const Mark: StoryObj = {
  name: '08 completion mark',
  render: () => (
    <Frame>
      <div className="cx-body"><CompletionMark order={1} tips={{ seen: 3, total: 5, stageName: 'Awareness' }} /></div>
    </Frame>
  ),
};
