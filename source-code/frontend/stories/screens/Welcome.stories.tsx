/**
 * @file    Welcome.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the welcome screen, one for each state of the mock-up.
 * @hf      HF-CUS-01
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WelcomeView } from '@/features/auth/components/WelcomePage';
import { DEALER, Frame, HINDI, LOOK, SCREEN } from './screen-data';

const meta = { title: 'screens/CUS-01 Welcome', parameters: SCREEN } satisfies Meta;
export default meta;

// The server sends the dealer name with every entry answer, on a phone and on a kiosk.
const draw = () => <Frame><WelcomeView entry={{ status: 'resolved', answer: { state: 'ACTIVE', language: 'en', dealerName: DEALER, tenant: LOOK } } as never} /></Frame>;

export const Main: StoryObj = { name: 'main', render: draw };
export const HindiText: StoryObj = { name: 'hindi-text', parameters: HINDI, render: draw };
export const Kiosk: StoryObj = { name: 'kiosk-with-a-dealer-name-from-the-qr', render: draw, globals: { viewport: { value: 'kiosk' } } };
