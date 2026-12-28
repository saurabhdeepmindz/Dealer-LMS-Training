/**
 * @file    Menu.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the menu screen.
 * @hf      HF-CUS-20
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MenuView, type MenuSnapshot } from '@/features/auth/components/MenuPage';
import { Frame, HINDI, SCREEN, noop } from './screen-data';

const meta = { title: 'screens/CUS-20 Menu', parameters: SCREEN } satisfies Meta;
export default meta;

const snapshot = (certificateEarned: boolean): MenuSnapshot => ({
  firstName: 'Amit', confirming: false, working: false,
  progress: { status: 'ready', view: certificateEarned ? { percent: 100, stagesStarted: 3, stagesTotal: 3, lessonsDone: 9, certificateEarned } : { percent: 11, stagesStarted: 1, stagesTotal: 3, lessonsDone: 1, certificateEarned } },
});
// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (view: MenuSnapshot) => () => <Frame back><MenuView snapshot={view} onLanguage={noop} onExitTap={noop} onStay={noop} onConfirm={noop} /></Frame>;

export const Main: StoryObj = { name: 'main', render: draw(snapshot(false)) };
export const HindiLabels: StoryObj = { name: 'hindi-labels', parameters: HINDI, render: draw(snapshot(false)) };
export const CertificateEarned: StoryObj = { name: 'certificate-earned', render: draw(snapshot(true)) };
