/**
 * @file    IdleNotice.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the are-you-still-there notice.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { IdleNotice } from '@/components/layout/IdleNotice';
import { LanguageStore } from '@/store/language.store';

const meta = {
  title: 'layout/IdleNotice',
  component: IdleNotice,
  args: { remaining: 30, red: false, onStay: () => undefined, onExit: () => undefined, store: new LanguageStore(null, 'en') },
} satisfies Meta<typeof IdleNotice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Counting: Story = {};
export const LastSeconds: Story = { args: { remaining: 5, red: true } };
export const Hindi: Story = { args: { store: new LanguageStore(null, 'hi') } };
