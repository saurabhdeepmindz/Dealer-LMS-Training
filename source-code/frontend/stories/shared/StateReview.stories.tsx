/**
 * @file    StateReview.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-010
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the review picture of HF-CUS-23.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StateReview } from '@/components/shared/StateReview';
import { LanguageStore } from '@/store/language.store';

const meta = { title: 'shared/StateReview', component: StateReview } satisfies Meta<typeof StateReview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = { args: { store: new LanguageStore(null, 'en') } };
export const Hindi: Story = { args: { store: new LanguageStore(null, 'hi') } };
