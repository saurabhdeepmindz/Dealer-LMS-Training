/**
 * @file    programme-home-text.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-14
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the text of the home screen and of the guide card line exists in English and in Hindi, with the same keys and the same holes, no text is empty, no stage name is written in the text, and UseText reads both tables.
 */
import { homeTextEn } from '@/resources/en/programme-home';
import { homeTextHi } from '@/resources/hi/programme-home';
import { translate } from '@/lib/use-text';

const holes = (s: string): string[] => [...s.matchAll(/\{([A-Za-z]+)\}/g)].map((m) => m[1]!).sort();

describe('HomeText both languages', () => {
  it('has every key in English and in Hindi, and no key in only one of them', () => {
    expect(Object.keys(homeTextHi).sort()).toEqual(Object.keys(homeTextEn).sort());
    expect(Object.keys(homeTextEn).length).toBeGreaterThan(30);
  });
  it('has no empty text in either language', () => {
    for (const table of [homeTextEn, homeTextHi]) for (const [k, v] of Object.entries(table)) expect([k, v.trim().length > 0]).toEqual([k, true]);
  });
  it('has the same holes ({name}, {stage}, ...) in both languages for each key', () => {
    for (const k of Object.keys(homeTextEn)) expect([k, holes(homeTextHi[k]!)]).toEqual([k, holes(homeTextEn[k]!)]);
  });
  it('writes Hindi in the Devanagari script (not a copy of the English)', () => {
    const same = Object.keys(homeTextEn).filter((k) => homeTextHi[k] === homeTextEn[k] && /[A-Za-z]{4,}/.test(homeTextEn[k]!));
    expect(same).toEqual([]);
    expect(homeTextHi['home.greeting']).toMatch(/[\u0900-\u097F]/);
  });
  it('writes no stage name in the text (the names come from the tenant)', () => {
    for (const v of [...Object.values(homeTextEn), ...Object.values(homeTextHi)]) expect(v).not.toMatch(/Awareness|Education|Assessment|जागरूकता|शिक्षा|मूल्यांकन/);
  });
  it('writes no word "Guest"', () => {
    for (const v of Object.values(homeTextEn)) expect(v).not.toMatch(/guest/i);
  });
  it('is read by UseText in both languages', () => {
    expect(translate('en', 'home.greeting', { name: 'Amit' })).toBe('Hello, Amit');
    expect(translate('hi', 'home.greeting', { name: 'Amit' })).toBe(homeTextHi['home.greeting']!.replace('{name}', 'Amit'));
    expect(translate('en', 'home.order.note')).toBe('Stages open in order.');
  });
  it('has the number words the guide message uses, from one to ten', () => {
    for (let n = 1; n <= 10; n += 1) { expect(homeTextEn[`home.count.${n}`]).toBeTruthy(); expect(homeTextHi[`home.count.${n}`]).toBeTruthy(); }
    expect(homeTextEn['home.count.3']).toBe('three');
  });
});
