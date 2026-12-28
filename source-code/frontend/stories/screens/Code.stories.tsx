/**
 * @file    Code.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the code screen.
 * @hf      HF-CUS-04
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CodeView, type CodeState } from '@/features/auth/components/CodePage';
import { Frame, SCREEN, noop } from './screen-data';

const meta = { title: 'screens/CUS-04 Code', parameters: SCREEN } satisfies Meta;
export default meta;

const flow = { setCode: noop, resent: noop, unlock: noop, changeNumber: noop, submit: async () => undefined, sendNewCode: async () => undefined, registrationId: () => 'story-registration' };
const MAIN: CodeState = { code: '', view: 'main', busy: false, lockSeconds: 0, waitMinutes: 0, maskedMobile: '+91 90XXXX0000', resendSeconds: 30 };
// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (state: CodeState) => () => <Frame back><CodeView state={state} flow={flow} /></Frame>;

export const Main: StoryObj = { name: 'main', render: draw(MAIN) };
export const Expired: StoryObj = { name: 'code-expired', render: draw({ ...MAIN, view: 'expired' }) };
export const Locked: StoryObj = { name: 'too-many-wrong-codes', render: draw({ ...MAIN, view: 'locked', lockSeconds: 600 }) };
