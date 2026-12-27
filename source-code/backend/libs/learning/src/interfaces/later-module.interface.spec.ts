/**
 * @file    later-module.interface.spec.ts
 * @module  Learning
 * @story   US-CUS03-007
 * @subtask ST-CUS03-007-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LaterModule is the assumed record of a later-phase module (kind, switch, clip address, answers); isLaterModule accepts the well-formed record and refuses a made-up kind, a switch that is not true or false, an unknown field and a clip address or answer list of the wrong shape.
 */
import { describe, expect, it } from 'vitest';
import { LATER_MODULE_KINDS, isLaterModule } from './later-module.interface.js';

describe('LaterModule', () => {
  it('names the two later-phase kinds and nothing else', () => {
    expect([...LATER_MODULE_KINDS]).toEqual(['hazard_scenarios', 'reaction_time']);
    expect(Object.isFrozen(LATER_MODULE_KINDS)).toBe(true);
  });

  it('accepts a module with a kind and a switch, and the optional clip address and answers', () => {
    expect(isLaterModule({ kind: 'reaction_time', on: false })).toBe(true);
    expect(isLaterModule({ kind: 'hazard_scenarios', on: true, clipAddress: 'clips/hazard-1', answers: [{ answerId: 'a1', text: 'Slow down' }] })).toBe(true);
  });

  it('refuses a kind that is not a later-phase kind, a switch that is not a boolean and a missing field', () => {
    expect(isLaterModule({ kind: 'quiz', on: true })).toBe(false);
    expect(isLaterModule({ kind: 'reaction_time', on: 'yes' })).toBe(false);
    expect(isLaterModule({ on: true })).toBe(false);
    expect(isLaterModule(null)).toBe(false);
    expect(isLaterModule('reaction_time')).toBe(false);
  });

  it('refuses an unknown field, a clip address of the wrong shape and answers of the wrong shape', () => {
    expect(isLaterModule({ kind: 'reaction_time', on: true, reactionTime: 312 })).toBe(false);
    expect(isLaterModule({ kind: 'hazard_scenarios', on: true, clipAddress: 42 })).toBe(false);
    expect(isLaterModule({ kind: 'hazard_scenarios', on: true, clipAddress: '' })).toBe(false);
    expect(isLaterModule({ kind: 'hazard_scenarios', on: true, answers: 'a1' })).toBe(false);
    expect(isLaterModule({ kind: 'hazard_scenarios', on: true, answers: [{ answerId: 'a1' }] })).toBe(false);
  });
});
