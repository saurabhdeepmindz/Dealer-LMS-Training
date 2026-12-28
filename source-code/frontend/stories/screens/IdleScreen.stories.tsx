/**
 * @file    IdleScreen.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-008
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the are-you-still-there notice over a screen.
 * @hf      HF-CUS-21
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { IdleNotice } from '@/components/layout/IdleNotice';
import { Frame, HINDI, SCREEN, noop } from './screen-data';

const meta = { title: 'screens/CUS-21 Still there', parameters: SCREEN } satisfies Meta;
export default meta;

// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (remaining: number, red: boolean) => () => (
  <Frame back idle={<IdleNotice remaining={remaining} red={red} onStay={noop} onExit={noop} />}>
    <div className="cx-body"><h1 className="cx-title">Awareness</h1></div>
  </Frame>
);

export const Main: StoryObj = { name: 'main', render: draw(20, false) };
export const LastSeconds: StoryObj = { name: 'counter-in-the-last-5-seconds-red', render: draw(5, true) };
export const HindiText: StoryObj = { name: 'hindi-text', parameters: HINDI, render: draw(20, false) };
