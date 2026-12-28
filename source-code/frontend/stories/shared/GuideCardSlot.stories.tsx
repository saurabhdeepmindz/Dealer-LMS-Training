/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/stories/shared/GuideCardSlot.stories.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-012-IN-01
 * @story US-CUS03-012
 * @contract none
 * @slice 12  @action new  @kind lib
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html  (states: guide-card-line, guide-card-line, guide-card-line, guide-card-line)
 */

import type { ReactElement } from 'react';
import { GuideCardSlot, type GuideCardPort } from '@/components/shared/GuideCardSlot';
import { GuideCardStore } from '@/store/guide-card.store';
import { LanguageStore } from '@/store/language.store';

/** One story: a name and a function that draws the component in that state. Storybook reads it, and so does the unit test, which calls render itself. */
export interface Story {
  readonly name: string;
  readonly render: () => ReactElement;
}

const meta = { title: 'shared/GuideCardSlot', component: GuideCardSlot, excludeStories: ['GuideCardSlotStories'] };
export default meta;

const memory = { getItem: (): string | null => null, setItem: (): void => undefined };
const english = (): LanguageStore => new LanguageStore(memory, 'en');
const TEXT = 'Walk round it before you ride.';

/** A stand-in for the chat card (another code base): it only shows what it was given. */
const StoryCard: GuideCardPort = ({ data, sound, expanded: open }) => (
  <div data-story-card="1">{data.firstName} {data.language} {sound ? 'sound on' : 'sound off'} {open ? 'open' : 'closed'}</div>
);

/** The card is off: the slot shows nothing. */
export const empty: Story = { name: 'empty', render: () => <GuideCardSlot variant="strip" text={TEXT} enabled={false} store={english()} guide={new GuideCardStore()} /> };

/** The chat card is loaded and is given the first name, the language and the text. */
export const hosted: Story = { name: 'hosted', render: () => <GuideCardSlot variant="strip" text={TEXT} name="Amit Demo" card={StoryCard} store={english()} guide={new GuideCardStore()} /> };

/** The guide and transcript are open. */
export const expanded: Story = {
  name: 'expanded',
  render: () => { const g = new GuideCardStore(); g.setExpanded(true); return <GuideCardSlot variant="strip" text={TEXT} name="Amit Demo" store={english()} guide={g} />; },
};

/** The sound is off; subtitles stay on. */
export const muted: Story = {
  name: 'muted',
  render: () => { const g = new GuideCardStore(); g.setSound(false); return <GuideCardSlot variant="strip" text={TEXT} name="Amit Demo" store={english()} guide={g} />; },
};

/**
 * Class RTM: ST-CUS03-012-IN-01 | US-CUS03-012 | none | criteria none of its own (platform controls apply)
 * @class GuideCardSlotStories
 * In plain words: The stories of the guide card slot for design review: empty, hosted, expanded, muted. Fake data only.
 * @dependencies GuideCardSlot (ST-CUS03-012-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const GuideCardSlotStories = { title: 'shared/GuideCardSlot', stories: [empty, hosted, expanded, muted] as readonly Story[] };
