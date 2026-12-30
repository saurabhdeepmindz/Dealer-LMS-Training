/**
 * @file    AppLink.stories.tsx
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @contract none
 * @status  built
 * @since   2026-12-30
 *
 * @description
 * Stories of the link to another screen of the app.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AppLink } from '@/components/ui/AppLink';

const meta = { title: 'ui/AppLink', component: AppLink } satisfies Meta<typeof AppLink>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { href: '/home', children: 'Go to Home' } };
