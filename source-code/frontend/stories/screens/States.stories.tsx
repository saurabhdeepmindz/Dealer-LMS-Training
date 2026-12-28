/**
 * @file    States.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Story of the review picture of the error, offline, empty and slow states.
 * @hf      HF-CUS-23
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StateReview } from '@/components/shared/StateReview';
import { Frame, SCREEN } from './screen-data';

const meta = { title: 'screens/CUS-23 States', parameters: SCREEN } satisfies Meta;
export default meta;

export const Main: StoryObj = { name: 'main', render: () => <Frame><StateReview /></Frame> };
