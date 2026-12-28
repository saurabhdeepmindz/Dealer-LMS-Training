/**
 * @file    AssistantGreeting.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the assistant greeting card. Fake data only.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';

const meta = { title: 'shared/AssistantGreeting', component: AssistantGreeting } satisfies Meta<typeof AssistantGreeting>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: { text: 'Welcome. I will help you learn about your new bike.' } };
export const Compact: Story = { args: { ...Full.args, variant: 'compact' } };
export const HindiText: Story = { args: { text: 'स्वागत है। मैं आपकी नई बाइक के बारे में सीखने में मदद करूँगी।' } };
