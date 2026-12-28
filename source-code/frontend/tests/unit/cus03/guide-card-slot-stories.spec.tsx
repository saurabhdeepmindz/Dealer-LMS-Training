/**
 * @file    guide-card-slot-stories.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-012
 * @subtask ST-CUS03-012-IN-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the guide card slot has four stories (empty, hosted, expanded, muted) for design review; each one is a plain function that draws without an error and shows what its name says. Storybook shows the same stories; here each one is drawn by calling its render function.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { GuideCardSlotStories, empty, hosted, expanded, muted } from '../../../stories/shared/GuideCardSlot.stories';

const draw = (story: { render: () => React.ReactElement }): string => renderToStaticMarkup(story.render());

describe('GuideCardSlot stories', () => {
  it('has the four stories of the LLD, in a list and by name, and names the component they show', () => {
    expect(GuideCardSlotStories.stories.map((s) => s.name)).toEqual(['empty', 'hosted', 'expanded', 'muted']);
    expect([empty, hosted, expanded, muted].map((s) => s.name)).toEqual(['empty', 'hosted', 'expanded', 'muted']);
    expect(GuideCardSlotStories.title).toBe('shared/GuideCardSlot');
  });
  it('every story draws without an error', () => {
    for (const s of GuideCardSlotStories.stories) expect(() => draw(s)).not.toThrow();
  });
  it('empty: the card is off and the slot shows nothing', () => {
    expect(draw(empty)).toBe('');
  });
  it('hosted: the fake chat card stands in the slot and gets the data', () => {
    const out = draw(hosted);
    expect(out).toContain('data-story-card');
    expect(out).toContain('Amit');
  });
  it('expanded: the guide and transcript are open', () => {
    expect(draw(expanded)).toContain('Transcript');
  });
  it('muted: the sound switch is off and the subtitle line is still there', () => {
    const out = draw(muted);
    expect(out).toContain('aria-label="Sound off"');
    expect(out).toContain('Guide &amp; transcript');
  });
  it('a story holds fake data only: no real name, number or address', () => {
    for (const s of GuideCardSlotStories.stories) expect(draw(s)).not.toMatch(/\d{10}|@|https?:/);
  });
});
