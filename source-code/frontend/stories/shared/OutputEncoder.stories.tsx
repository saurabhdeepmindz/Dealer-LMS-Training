/**
 * @file    OutputEncoder.stories.tsx
 * @module  Frontend
 * @story   US-PLT01-003
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the safe text output. Fake data only.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { OutputEncoder } from '@/components/shared/OutputEncoder';

const meta = { title: 'shared/OutputEncoder', component: OutputEncoder } satisfies Meta<typeof OutputEncoder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PlainText: Story = { args: { text: 'Walk round it before you ride.' } };
export const MarkupShownAsText: Story = { args: { text: '<img src=x onerror=alert(1)>' } };
export const KeptLineBreaks: Story = { args: { text: 'First line\nSecond line', as: 'p', multiline: true } };
export const NotText: Story = { args: { text: { unexpected: true } } };
