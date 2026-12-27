/**
 * @file    states-text-en.spec.ts
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-04
 * @contract none
 * @hf      HF-CUS-23-error-offline-empty-and-slow-network-sta.html, HF-CUS-22-session-ended.html
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: every text the state cards, the review page and the session-ended page need exists in English, with the wording of the
 * drawings, and nothing else is in the table.
 */
import { statesTextEn } from '@/resources/en/states';
import { translate } from '@/lib/use-text';

export const REQUIRED_KEYS = 'states.offline.title states.offline.body states.offline.action states.server.title states.server.body states.server.action states.empty.title states.empty.body states.empty.action states.slow.title states.slow.body states.slow.action states.codeFailed.title states.codeFailed.body states.codeFailed.action states.blocked.title states.blocked.body states.blocked.action states.review.title states.review.sub states.review.mapSub states.review.note states.review.shownOn states.ended.title states.ended.thanks states.ended.thanksNoName states.ended.kioskReturn states.ended.phoneLine states.ended.startAgain error.network error.server error.validation error.notFound error.rateLimited error.session error.forbidden error.unknown error.codeFailed'.split(' ');

describe('statesTextEn', () => {
  it('has every required key and no other', () => {
    expect(Object.keys(statesTextEn).sort()).toEqual([...REQUIRED_KEYS].sort());
  });
  it('has a plain non-empty text for each key and no markup', () => {
    for (const [k, v] of Object.entries(statesTextEn)) {
      expect(v.trim().length, k).toBeGreaterThan(0);
      expect(v, k).not.toMatch(/[<>]/);
    }
  });
  it('uses the wording of the drawing for the six cards', () => {
    expect(statesTextEn['states.offline.title']).toBe('You are offline');
    expect(statesTextEn['states.offline.body']).toBe('We cannot reach the internet. Your answers are kept and will be sent when you are back online.');
    expect(statesTextEn['states.server.title']).toBe('Something went wrong on our side');
    expect(statesTextEn['states.empty.action']).toBe('Go to the lessons');
    expect(statesTextEn['states.slow.action']).toBe('Keep waiting');
    expect(statesTextEn['states.codeFailed.action']).toBe('Check my number');
    expect(statesTextEn['states.blocked.action']).toBe('Type instead');
  });
  it('uses the wording of the drawing for the session-ended page', () => {
    expect(statesTextEn['states.ended.title']).toBe('Your session has ended');
    expect(statesTextEn['states.ended.thanks']).toContain('{name}');
    expect(statesTextEn['states.ended.kioskReturn']).toContain('{seconds}');
    expect(statesTextEn['states.ended.startAgain']).toBe('Start again');
  });
  it('never says whether a number is registered', () => {
    expect(statesTextEn['states.codeFailed.body'] + statesTextEn['error.codeFailed']).not.toMatch(/registered|account|exists|not found/i);
  });
  it('shows no technical word in any failure text', () => {
    for (const k of REQUIRED_KEYS.filter((x) => x.startsWith('error.') || x.startsWith('states.server'))) {
      expect(statesTextEn[k], k).not.toMatch(/stack|sql|query|exception|undefined|null|\/api\//i);
    }
  });
  it('is reachable through the text function', () => {
    expect(translate('en', 'states.offline.title')).toBe('You are offline');
    expect(translate('en', 'states.ended.kioskReturn', { seconds: 10 })).toContain('10');
  });
});
