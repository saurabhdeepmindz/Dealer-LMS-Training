/**
 * @file    results.port.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the results door: the guards accept a good list of scores and of rewards and refuse a wrong one (a bad number, a missing field, an extra
 * field), so a broken owner class is caught at the door.
 */
import { describe, expect, it } from 'vitest';
import { isRewardList, isScoreList } from './results.port.js';

const score = (over: Record<string, unknown> = {}) => ({ stageId: 'st1', score: 8, outOf: 10, ...over });
const reward = (over: Record<string, unknown> = {}) => ({ rewardId: 'r1', name: 'Safe rider', earnedAt: '2026-12-27T10:00:00.000Z', ...over });

describe('isScoreList (the answer of scoresFor)', () => {
  it('accepts an empty list and a list of scores', () => {
    expect(isScoreList([])).toBe(true);
    expect(isScoreList([score(), score({ stageId: 'st2', score: 0 })])).toBe(true);
  });
  it('refuses a score above the total, a negative or fractional number, a missing field, an extra field and a non-list', () => {
    for (const bad of [null, {}, [score({ score: 11 })], [score({ score: -1 })], [score({ outOf: 0 })], [score({ outOf: 1.5 })], [score({ stageId: '' })], [score({ answers: ['a'] })], ['x']]) expect(isScoreList(bad)).toBe(false);
  });
});

describe('isRewardList (the answer of rewardsFor)', () => {
  it('accepts an empty list and a list of rewards', () => {
    expect(isRewardList([])).toBe(true);
    expect(isRewardList([reward()])).toBe(true);
  });
  it('refuses a bad date, a missing name, an extra field and a non-list', () => {
    for (const bad of [null, {}, [reward({ earnedAt: 'x' })], [reward({ name: '' })], [reward({ rewardId: '' })], [reward({ mobile: '9876543210' })], [1]]) expect(isRewardList(bad)).toBe(false);
  });
});
