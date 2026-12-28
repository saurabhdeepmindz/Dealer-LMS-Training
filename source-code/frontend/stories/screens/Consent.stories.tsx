/**
 * @file    Consent.stories.tsx
 * @module  Frontend
 * @story   US-CUS01-009
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the consent screen.
 * @hf      HF-CUS-03
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ConsentView } from '@/features/auth/components/ConsentPage';
import type { PanelState } from '@/features/auth/components/FullTextPanel';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { Frame, HINDI, SCREEN } from './screen-data';

const meta = { title: 'screens/CUS-03 Consent', parameters: SCREEN } satisfies Meta;
export default meta;

const EN = {
  noticeVersion: 'story-1', language: 'en', summary: 'Here is what we keep and why, in a few lines. You can read the full text below.',
  choices: [
    { key: 'learningRecord', required: true, label: 'My learning record', text: 'Keep my name, mobile number, progress and scores so I can finish the programme and get my certificate.' },
    { key: 'messages', required: false, label: 'Messages', text: 'Send me messages about my progress and certificate.' },
    { key: 'improveLessons', required: false, label: 'Improve the lessons', text: 'Use my answers, without my name, to improve the lessons.' },
  ],
  neverKept: 'We keep nothing about children, no Aadhaar number, and no face or voice recordings.',
  fullText: 'The full text of the notice.',
};
const HI = {
  ...EN, language: 'hi', summary: 'हम क्या रखते हैं और क्यों, कुछ पंक्तियों में। पूरा पाठ नीचे पढ़ सकते हैं।',
  choices: [
    { ...EN.choices[0]!, label: 'मेरा सीखने का रिकॉर्ड', text: 'मेरा नाम, मोबाइल नंबर, प्रगति और अंक रखें।' },
    { ...EN.choices[1]!, label: 'संदेश', text: 'मेरी प्रगति और प्रमाणपत्र के बारे में संदेश भेजें।' },
    { ...EN.choices[2]!, label: 'पाठ बेहतर बनाना', text: 'मेरे जवाब, बिना नाम के, पाठ बेहतर बनाने में लगाएँ।' },
  ],
  neverKept: 'हम बच्चों के बारे में कुछ नहीं रखते, न आधार नंबर, न चेहरे या आवाज़ की रिकॉर्डिंग।',
};
// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (notice: typeof EN, panel?: PanelState) => () => (
  <Frame back><ConsentView state={{ status: 'loaded', notice }} values={{ messages: true, improveLessons: false }} panelInitial={panel} draft={new RegistrationDraftStore(null)} /></Frame>
);

export const Main: StoryObj = { name: 'main', render: draw(EN) };
export const HindiText: StoryObj = { name: 'hindi-text', parameters: HINDI, render: draw(HI) };
export const FullTextFailed: StoryObj = { name: 'full-text-failed-to-load', render: draw(EN, { status: 'failed' }) };
