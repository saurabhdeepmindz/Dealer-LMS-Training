/**
 * @file    programme-lesson-text.spec.ts
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-10
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the text of the Awareness tip screen exists in English and in Hindi, with the same keys and the same holes, no text is empty, no stage name is written in the text, and UseText reads both tables.
 */
import { lessonTextEn } from '@/resources/en/programme-lesson';
import { lessonTextHi } from '@/resources/hi/programme-lesson';
import { translate } from '@/lib/use-text';

const holes = (s: string): string[] => [...s.matchAll(/\{([A-Za-z]+)\}/g)].map((m) => m[1]!).sort();

describe('LessonText both languages', () => {
  it('has every key in English and in Hindi, and no key in only one of them', () => {
    expect(Object.keys(lessonTextHi).sort()).toEqual(Object.keys(lessonTextEn).sort());
    expect(Object.keys(lessonTextEn).length).toBeGreaterThan(25);
  });
  it('has no empty text in either language', () => {
    for (const table of [lessonTextEn, lessonTextHi]) for (const [k, v] of Object.entries(table)) expect([k, v.trim().length > 0]).toEqual([k, true]);
  });
  it('has the same holes ({current}, {total}, ...) in both languages for each key', () => {
    for (const k of Object.keys(lessonTextEn)) expect([k, holes(lessonTextHi[k]!)]).toEqual([k, holes(lessonTextEn[k]!)]);
  });
  it('writes Hindi in the Devanagari script (not a copy of the English)', () => {
    const same = Object.keys(lessonTextEn).filter((k) => lessonTextHi[k] === lessonTextEn[k] && /[A-Za-z]{4,}/.test(lessonTextEn[k]!));
    expect(same).toEqual([]);
    expect(lessonTextHi['lesson.continue']).toMatch(/[\u0900-\u097F]/);
  });
  it('writes no stage name in the text (the names come from the tenant)', () => {
    for (const v of [...Object.values(lessonTextEn), ...Object.values(lessonTextHi)]) expect(v).not.toMatch(/Awareness|Education|Assessment|जागरूकता|शिक्षा|मूल्यांकन/);
  });
  it('has the buttons, the bar labels and the tip counter the screen needs', () => {
    for (const k of ['lesson.continue', 'lesson.finish', 'lesson.skip', 'lesson.tipOf', 'lesson.state.current', 'lesson.state.seen', 'lesson.state.skipped', 'lesson.state.todo', 'lesson.aiTag', 'lesson.skipped.goBack', 'lesson.skipped.notNow']) {
      expect([k, lessonTextEn[k] !== undefined, lessonTextHi[k] !== undefined]).toEqual([k, true, true]);
    }
  });
  it('is read by UseText in both languages', () => {
    expect(translate('en', 'lesson.tipOf', { current: 1, total: 5 })).toBe('Tip 1 of 5');
    expect(translate('hi', 'lesson.tipOf', { current: 1, total: 5 })).toBe(lessonTextHi['lesson.tipOf']!.replace('{current}', '1').replace('{total}', '5'));
    expect(translate('en', 'lesson.aiTag')).toBe('AI-generated picture');
  });
});
