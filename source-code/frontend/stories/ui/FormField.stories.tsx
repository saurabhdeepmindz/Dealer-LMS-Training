/**
 * @file    FormField.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the form field. Fake data only.
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from '@/components/ui/FormField';

const meta = { title: 'ui/FormField', component: FormField, args: { id: 'mobile', label: 'Mobile number', value: '', onChange: () => undefined } } satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { placeholder: '10 digits', hint: 'We send a code to this number.' } };
export const WithPrefix: Story = { args: { prefix: '+91', value: '00000 00000' } };
export const Invalid: Story = { args: { value: '123', error: 'Enter a 10 digit number.' } };
export const Disabled: Story = { args: { value: 'Demo', disabled: true } };
