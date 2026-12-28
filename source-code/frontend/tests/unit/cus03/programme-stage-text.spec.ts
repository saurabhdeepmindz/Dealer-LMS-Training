/**
 * @file    programme-stage-text.spec.ts
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-07
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: every text of the stage-complete and coming-soon screens exists in English and Hindi, with the same places for values.
 */
import { stageTextEn } from '@/resources/en/programme-stage';
import { stageTextHi } from '@/resources/hi/programme-stage';
import { makeText } from '@/lib/use-text';

const places = (v: string) => (v.match(/\{\w+\}/g) ?? []).sort();

describe('StageText', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(stageTextHi).sort()).toEqual(Object.keys(stageTextEn).sort());
  });

  it('keeps the same places for values in Hindi and leaves no text empty', () => {
    for (const [key, value] of Object.entries(stageTextEn)) {
      expect(places(stageTextHi[key]!), key).toEqual(places(value));
      expect(stageTextHi[key]!.trim(), key).not.toBe('');
    }
  });

  it('is found through the shared text lookup', () => {
    expect(makeText({ current: () => 'en' })('stage.title', { order: 1 })).toBe('Stage 1 complete');
    expect(makeText({ current: () => 'hi' })('stage.home')).toBe(stageTextHi['stage.home']);
  });
});
