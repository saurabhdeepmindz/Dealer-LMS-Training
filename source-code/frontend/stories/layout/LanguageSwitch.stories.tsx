/**
 * @file    LanguageSwitch.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the language switch.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { LanguageStore } from '@/store/language.store';

const meta = { title: 'layout/LanguageSwitch', component: LanguageSwitch } satisfies Meta<typeof LanguageSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = { args: { store: new LanguageStore(null, 'en') } };
export const Hindi: Story = { args: { store: new LanguageStore(null, 'hi') } };
