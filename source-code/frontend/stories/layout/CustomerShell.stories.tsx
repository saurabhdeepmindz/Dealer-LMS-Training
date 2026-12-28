/**
 * @file    CustomerShell.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the page frame of the customer screens: header, content, pinned button bar.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { ActionBar } from '@/components/ui/ActionBar';

// The shell is itself the page column, so the story is not wrapped in a second one.
const meta = { title: 'layout/CustomerShell', component: CustomerShell, parameters: { bare: true } } satisfies Meta<typeof CustomerShell>;
export default meta;
type Story = StoryObj<typeof meta>;

const page = (lines: number) => (
  <>
    <div className="cx-body">{Array.from({ length: lines }, (_, i) => <p key={i}>Sample line {i + 1}</p>)}</div>
    <ActionBar primary={{ label: 'Continue' }} secondary={{ label: 'Skip' }} />
  </>
);

export const ShortContent: Story = { args: { children: page(3) } };
/** Taller than the window: the button bar must stay on screen. */
export const LongContent: Story = { args: { children: page(60), backHref: '#' } };
