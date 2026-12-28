/**
 * @file    ActionBar.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the bottom button bar.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ActionBar } from '@/components/ui/ActionBar';

const meta = { title: 'ui/ActionBar', component: ActionBar } satisfies Meta<typeof ActionBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryOnly: Story = { args: { primary: { label: 'Continue' } } };
export const PrimaryAndSecondary: Story = { args: { primary: { label: 'Continue' }, secondary: { label: 'Skip' } } };
export const Disabled: Story = { args: { primary: { label: 'Send code', disabled: true } } };
