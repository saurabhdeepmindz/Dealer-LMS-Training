/**
 * @file    Home.stories.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the home screen with the three stages.
 * @hf      HF-CUS-05
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HomePage } from '@/features/programme/components/HomePage';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { Programme, ProgressView } from '@/features/programme/types/programme.types';
import { Frame, SCREEN, SESSION } from './screen-data';

const meta = { title: 'screens/CUS-05 Home', parameters: SCREEN } satisfies Meta;
export default meta;

const stage = (stageId: string, name: string, order: number, parts: string[]) => ({ stageId, name, order, minutes: 5, hidden: false, parts: parts.map((p, i) => ({ partId: `${stageId}p${i + 1}`, name: p, order: i + 1 })) });
const PROGRAMME: Programme = {
  version: 1, unlockInOrder: true, modules: [],
  stages: [
    stage('s1', 'Awareness', 1, ['Safety tips', 'Helmet tips', "My vehicle's safety"]),
    stage('s2', 'Education', 2, ['Family story', 'Hazard scenarios', 'Reaction and stopping distance']),
    stage('s3', 'Assessment', 3, ['Quiz', 'Your result', 'Certificate']),
  ],
};
const progress = (percent: number, lessonsDone: number, states: ReadonlyArray<'done' | 'open' | 'locked'>, finished = false) => ({
  percent, stagesStarted: lessonsDone > 0 ? 1 : 0, stagesTotal: 3, lessonsDone, lessonsTotal: 9, certificateEarned: finished,
  stages: states.map((state, i) => ({ stageId: `s${i + 1}`, state, percent: state === 'done' ? 100 : state === 'open' && lessonsDone > 0 ? 33 : 0 })),
  next: finished ? null : { stageId: 's1', lessonId: 's1p1', tipIndex: 0 },
}) as unknown as ProgressView;

// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (view: ProgressView) => () => (
  <Frame><HomePage session={SESSION} programmeLoader={new ReadLoader(async () => PROGRAMME)} progressLoader={new ReadLoader(async () => view)} /></Frame>
);

export const Main: StoryObj = { name: 'main', render: draw(progress(11, 1, ['open', 'locked', 'locked'])) };
export const FirstVisit: StoryObj = { name: 'first-visit', render: draw(progress(0, 0, ['open', 'locked', 'locked'])) };
export const AllStagesDone: StoryObj = { name: 'all-stages-done', render: draw(progress(100, 9, ['done', 'done', 'done'], true)) };
