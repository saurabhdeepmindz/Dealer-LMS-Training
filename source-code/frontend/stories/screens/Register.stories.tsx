/**
 * @file    Register.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the registration screen.
 * @hf      HF-CUS-02
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { RegisterView, type RegisterState } from '@/features/auth/components/RegisterPage';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { DEALER, Frame, SCREEN, noop } from './screen-data';

const meta = { title: 'screens/CUS-02 Registration', parameters: SCREEN } satisfies Meta;
export default meta;

const flow = { setName: noop, setMobile: noop, setAgreed: noop, keepDraft: noop, changeNumber: noop, submit: async () => undefined, sendCode: async () => undefined };
const EMPTY: RegisterState = { name: '', mobile: '', agreed: false, errors: {}, view: 'form', busy: false, waitMinutes: 0 };
const FILLED: RegisterState = { ...EMPTY, name: 'Amit Verma', mobile: '9000000000', agreed: true };
// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (state: RegisterState) => () => <Frame back><RegisterView state={state} dealerName={DEALER} flow={flow} draft={new RegistrationDraftStore(null)} /></Frame>;

export const Main: StoryObj = { name: 'main', render: draw(FILLED) };
export const AlreadyRegistered: StoryObj = { name: 'mobile-number-already-registered', render: draw({ ...FILLED, view: 'already' }) };
export const MessageNotSent: StoryObj = { name: 'text-message-could-not-be-sent', render: draw({ ...FILLED, view: 'sms-failed' }) };
