/**
 * @file    CustomerHeader.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the top bar of the customer screens.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CustomerHeader } from '@/components/layout/CustomerHeader';

const meta = { title: 'layout/CustomerHeader', component: CustomerHeader } satisfies Meta<typeof CustomerHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};
export const WithBack: Story = { args: { backHref: '#' } };
