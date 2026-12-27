/**
 * @file    states-text-hi.spec.ts
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-05
 * @contract none
 * @hf      HF-CUS-23-error-offline-empty-and-slow-network-sta.html, HF-CUS-22-session-ended.html
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: every English state text has a Hindi text with the same holes, and the text function gives Hindi in Hindi.
 */
import { statesTextEn } from '@/resources/en/states';
import { statesTextHi } from '@/resources/hi/states';
import { translate } from '@/lib/use-text';

const holes = (s: string): string[] => [...s.matchAll(/\{([A-Za-z]+)\}/g)].map((m) => m[1]).sort();

describe('statesTextHi', () => {
  it('has exactly the keys of the English table', () => {
    expect(Object.keys(statesTextHi).sort()).toEqual(Object.keys(statesTextEn).sort());
  });
  it('has Hindi letters in every text', () => {
    for (const [k, v] of Object.entries(statesTextHi)) expect(v, k).toMatch(/[\u0900-\u097F]/);
  });
  it('has the same holes as the English text', () => {
    for (const k of Object.keys(statesTextEn)) expect(holes(statesTextHi[k]), k).toEqual(holes(statesTextEn[k]));
  });
  it('has no markup and no technical word', () => {
    for (const [k, v] of Object.entries(statesTextHi)) {
      expect(v, k).not.toMatch(/[<>]/);
      expect(v, k).not.toMatch(/stack|sql|exception|undefined|null/i);
    }
  });
  it('never says whether a number is registered', () => {
    expect(statesTextHi['states.codeFailed.body'] + statesTextHi['error.codeFailed']).not.toMatch(/पंजीकृत|खाता/);
  });
  it('is reached through the text function in Hindi, and fills the holes', () => {
    expect(translate('hi', 'states.offline.title')).toBe(statesTextHi['states.offline.title']);
    expect(translate('hi', 'states.ended.kioskReturn', { seconds: 10 })).toContain('10');
  });
});
