/**
 * @file    SessionEnded.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-009
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the session-ended screen.
 * @hf      HF-CUS-22
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SessionEndedView } from '@/features/auth/components/SessionEndedPage';
import { Frame, SCREEN } from './screen-data';

const meta = { title: 'screens/CUS-22 Session ended', parameters: SCREEN } satisfies Meta;
export default meta;

// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (kiosk: boolean) => () => <Frame><SessionEndedView name="Amit" state={{ kiosk, remaining: kiosk ? 10 : 0, showBar: kiosk, showComeBack: !kiosk }} /></Frame>;

// The mock-up's main state shows neither the kiosk bar nor the phone line; a real session is always one of the two.
export const Main: StoryObj = { name: 'main', render: () => <Frame><SessionEndedView name="Amit" state={{ kiosk: false, remaining: 0, showBar: false, showComeBack: false }} /></Frame> };
export const Kiosk: StoryObj = { name: 'kiosk-with-automatic-return', render: draw(true), globals: { viewport: { value: 'kiosk' } } };
export const Phone: StoryObj = { name: 'phone-with-a-come-back-any-time-line', render: draw(false) };
