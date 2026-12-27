/**
 * @file    stage-state.port.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the stage state door: the shapes the owner epic must give (the guards the progress service uses to check what comes back) accept a
 * good answer and refuse a wrong one, so a broken owner class is caught at the door and never reaches the customer.
 */
import { describe, expect, it } from 'vitest';
import { isStageRefresh, isStageStates } from './stage-state.port.js';

const stage = (over: Record<string, unknown> = {}) => ({ stageId: 'st1', name: 'Basics', state: 'open', lessonsDone: 1, lessonsTotal: 3, ...over });
const states = (over: Record<string, unknown> = {}) => ({ percent: 33, stagesStarted: 1, stagesTotal: 2, lessonsDone: 1, lessonsTotal: 6, stages: [stage()], next: { stageId: 'st1', lessonId: 'l2', tipIndex: 0 }, ...over });

describe('isStageStates (the answer of statesFor)', () => {
  it('accepts a complete answer, with or without a next step', () => {
    expect(isStageStates(states())).toBe(true);
    expect(isStageStates(states({ next: null }))).toBe(true);
  });

  it('refuses a missing field, a wrong type, a percent outside 0 to 100 and a count that is not a whole number', () => {
    for (const bad of [null, 'x', {}, states({ percent: 101 }), states({ percent: -1 }), states({ lessonsDone: 1.5 }), states({ stages: 'x' }), states({ next: { lessonId: 'l1' } }), states({ stagesStarted: '1' })]) expect(isStageStates(bad)).toBe(false);
  });

  it('refuses a stage with an unknown state or a done count above the total', () => {
    expect(isStageStates(states({ stages: [stage({ state: 'finished' })] }))).toBe(false);
    expect(isStageStates(states({ stages: [stage({ lessonsDone: 4, lessonsTotal: 3 })] }))).toBe(false);
    for (const state of ['locked', 'open', 'done']) expect(isStageStates(states({ stages: [stage({ state })] }))).toBe(true);
  });

  it('carries no field outside the contract: a stage with an extra field is refused', () => {
    expect(isStageStates(states({ stages: [stage({ mobile: '9876543210' })] }))).toBe(false);
    expect(isStageStates(states({ mobile: '9876543210' }))).toBe(false);
  });
});

describe('isStageRefresh (the answer of refresh)', () => {
  it('accepts a stage id with its state and refuses anything else', () => {
    expect(isStageRefresh({ stageId: 'st1', state: 'done' })).toBe(true);
    for (const bad of [null, {}, { stageId: '', state: 'done' }, { stageId: 'st1', state: 'x' }, { stageId: 'st1', state: 'done', extra: 1 }]) expect(isStageRefresh(bad)).toBe(false);
  });
});
