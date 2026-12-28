/**
 * @file    ConfirmDialog.stories.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the yes or no dialog. Fake data only.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ConfirmDialog, type ConfirmText } from '@/components/shared/ConfirmDialog';

const english: ConfirmText = { title: 'Exit this session?', body: 'You will need a new code to come back.', confirmLabel: 'Exit session', cancelLabel: 'Stay here', closeLabel: 'Close' };
const hindi: ConfirmText = { title: 'सत्र से बाहर निकलें?', body: 'वापस आने के लिए आपको नया कोड चाहिए।', confirmLabel: 'बाहर निकलें', cancelLabel: 'यहीं रहें', closeLabel: 'बंद करें' };

const meta = {
  title: 'shared/ConfirmDialog',
  component: ConfirmDialog,
  args: { open: true, text: english, onConfirm: () => undefined, onCancel: () => undefined },
} satisfies Meta<typeof ConfirmDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Busy: Story = { args: { busy: true } };
export const HindiLabels: Story = { args: { text: hindi } };
