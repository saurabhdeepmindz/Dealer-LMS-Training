/**
 * @file    StateMessage.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the state cards: offline, server, empty, slow, code failed, blocked.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StateCards, StateMessage } from '@/components/shared/StateMessage';
import { LanguageStore } from '@/store/language.store';

const meta = {
  title: 'shared/StateMessage',
  component: StateMessage,
  args: { kind: 'offline', store: new LanguageStore(null, 'en') },
} satisfies Meta<typeof StateMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Offline: Story = {};
export const Server: Story = { args: { kind: 'server' } };
export const Empty: Story = { args: { kind: 'empty' } };
export const Slow: Story = { args: { kind: 'slow' } };
export const CodeFailed: Story = { args: { kind: 'codeFailed' } };
export const Blocked: Story = { args: { kind: 'blocked' } };
export const AllInHindi: Story = { render: () => <StateCards store={new LanguageStore(null, 'hi')} /> };
