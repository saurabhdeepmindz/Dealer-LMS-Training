/**
 * @file    ComingSoon.stories.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Story of the placeholder of a part a later release builds.
 * @hf      none
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { Frame, HINDI, SCREEN } from '../screens/screen-data';

const meta = { title: 'shared/ComingSoon', parameters: SCREEN } satisfies Meta;
export default meta;

const draw = () => (
  <Frame back>
    <ComingSoon feature="quiz" />
  </Frame>
);

export const Quiz: StoryObj = { name: 'quiz', render: draw };
export const QuizHindi: StoryObj = { name: 'quiz hindi-text', parameters: HINDI, render: draw };
