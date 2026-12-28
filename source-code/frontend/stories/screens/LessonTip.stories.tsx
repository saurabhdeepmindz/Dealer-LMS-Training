/**
 * @file    LessonTip.stories.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Stories of the two lesson tip screens: Awareness and Education (know your bike).
 * @hf      HF-CUS-06, HF-CUS-07
 */
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LessonTipPage, type LessonTipPageProps } from '@/features/programme/components/LessonTipPage';
import type { LessonRead } from '@/features/programme/hooks/useLesson';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { LessonView } from '@/features/programme/services/lesson.service';
import { Frame, HINDI, SCREEN, noop } from './screen-data';

const meta = { title: 'screens/CUS-06 and 07 Lesson tip', parameters: SCREEN } satisfies Meta;
export default meta;

const tips = (count: number, heading: string, text: string, pictureAlt: string | null): LessonView['tips'] =>
  Array.from({ length: count }, (_, index) => ({ index, kind: 'tip', heading, text, usedLanguage: 'en', pictureAddress: null, pictureAlt, aiGenerated: pictureAlt !== null, clipAddress: null, readAloud: false, state: 'not_started' as const }));

const AWARENESS: LessonView = {
  lessonId: 's1p1', stageId: 's1', name: 'Awareness', language: 'en', complete: false, rewardLink: null, tipCount: 5, vehicle: null,
  tips: tips(5, 'Walk round it before you ride', 'Tyres firm and not worn, both brakes firm, lights, indicators and horn working, mirrors set, side-stand up. It takes less than a minute.', 'Rider crouching to check the front tyre'),
};
const AWARENESS_HI: LessonView = {
  ...AWARENESS, name: 'जागरूकता', language: 'hi',
  tips: tips(5, 'सवारी से पहले बाइक का एक चक्कर लगाएँ', 'टायर कसे हुए और घिसे नहीं हों, दोनों ब्रेक कसे हों, लाइट, इंडिकेटर और हॉर्न चल रहे हों, शीशे ठीक हों, साइड-स्टैंड ऊपर हो। इसमें एक मिनट से भी कम लगता है।', 'सामने के टायर की जाँच करता सवार'),
};
const BIKE: LessonView = {
  lessonId: 's2p1', stageId: 's2', name: 'Education: know your bike', language: 'en', complete: false, rewardLink: null, tipCount: 4,
  tips: tips(4, 'Your brakes', 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.', null),
  vehicle: { general: false, modelId: 'm1', name: 'Hero Splendor+', points: [{ id: '1', title: 'Front brake', note: 'Right handle.' }, { id: '2', title: 'Rear brake', note: 'Right foot.' }] },
};
const BIKE_GENERAL: LessonView = { ...BIKE, vehicle: { general: true, reason: 'not-covered', modelId: null, points: [] } };
const BIKE_HI: LessonView = { ...BIKE, name: 'शिक्षा: अपनी बाइक को जानें', language: 'hi', tips: tips(4, 'आपके ब्रेक', 'जानें कि कौन सा लीवर किस पहिये पर काम करता है। दोनों ब्रेक साथ लगाएँ।', null) };
/** Tips 2 and 4 skipped, the rest seen: the last step offers them again. */
const SKIPPED = { position: 4, marks: ['seen', 'skipped', 'seen', 'skipped', 'seen'] as const, review: true, revisit: false, done: false };

// eslint-disable-next-line react/display-name -- a story render, not a component
const draw = (lesson: LessonView, extra: Partial<LessonTipPageProps> = {}) => () => (
  <Frame back>
    <LessonTipPage
      stageId={lesson.stageId} lessonId={lesson.lessonId} navigate={noop} saveApi={{ save: async () => ({}) } as never}
      lessonLoader={new ReadLoader<LessonRead>(async () => ({ kind: 'lesson', lesson }))} {...extra}
    />
  </Frame>
);

export const Main: StoryObj = { name: '06 main', render: draw(AWARENESS) };
export const HindiText: StoryObj = { name: '06 hindi-text', parameters: HINDI, render: draw(AWARENESS_HI) };
export const SlowPicture: StoryObj = { name: '06 picture-slow-to-load', render: draw(AWARENESS, { pictureStatus: 'slow' }) };
export const SkippedTips: StoryObj = { name: '06 skipped-tips-offered-again', render: draw(AWARENESS, { initialFlow: SKIPPED }) };
export const Bike: StoryObj = { name: '07 main', render: draw(BIKE) };
export const BikeNotCovered: StoryObj = { name: '07 model-not-covered-general-tips', render: draw(BIKE_GENERAL) };
export const BikeHindi: StoryObj = { name: '07 hindi-text', parameters: HINDI, render: draw(BIKE_HI) };
