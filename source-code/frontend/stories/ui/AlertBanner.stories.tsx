/**
 * @file    AlertBanner.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the message banner: info, warning, error, plain.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AlertBanner } from '@/components/ui/AlertBanner';

const meta = { title: 'ui/AlertBanner', component: AlertBanner, args: { kind: 'info', text: 'We will send a code to your mobile.' } } satisfies Meta<typeof AlertBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const Warning: Story = { args: { kind: 'warn', title: 'Check your number', text: 'The number looks short.' } };
export const Error: Story = { args: { kind: 'err', title: 'Code not accepted', text: 'Try again.' } };
export const Plain: Story = { args: { kind: 'plain' } };
export const WithAction: Story = { args: { kind: 'err', text: 'The code has expired.', actions: <button type="button" className="cx-btn sec">Send a new code</button> } };
