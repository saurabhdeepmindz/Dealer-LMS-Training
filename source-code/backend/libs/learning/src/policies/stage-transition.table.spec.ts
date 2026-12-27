/**
 * @file    stage-transition.table.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageTransitionTable lists the only steps a stage state may take (locked to open, open to done; done is final) as data the platform status policy can use; every other step, an unknown name and a name from the object prototype are refused.
 */
import { describe, expect, it } from 'vitest';
import { StatusTransitionPolicy } from '@libs/core';
import { StageTransitionTable } from './stage-transition.table.js';

const policy = new StatusTransitionPolicy();

describe('StageTransitionTable', () => {
  it('names the table and lists locked to open and open to done only', () => {
    expect(StageTransitionTable.TABLE.name).toBe('stage_state');
    expect(StageTransitionTable.TABLE.allowed).toEqual({ locked: ['open'], open: ['done'], done: [] });
  });

  it('is frozen: nobody can add a step at run time', () => {
    expect(Object.isFrozen(StageTransitionTable.TABLE)).toBe(true);
    expect(Object.isFrozen(StageTransitionTable.TABLE.allowed)).toBe(true);
    expect(() => (StageTransitionTable.TABLE.allowed.done as string[]).push('open')).toThrow();
  });

  it('allows locked to open and open to done through the platform status policy', () => {
    expect(policy.isAllowed(StageTransitionTable.TABLE, 'locked', 'open')).toBe(true);
    expect(policy.isAllowed(StageTransitionTable.TABLE, 'open', 'done')).toBe(true);
    expect(() => policy.assertAllowed(StageTransitionTable.TABLE, 'open', 'done')).not.toThrow();
  });

  it('refuses a step back, a skipped step and a way out of done: the platform policy raises the illegal-step refusal', () => {
    for (const [from, to] of [['open', 'locked'], ['done', 'open'], ['done', 'locked'], ['locked', 'done']] as const) {
      expect(policy.isAllowed(StageTransitionTable.TABLE, from, to)).toBe(false);
      expect(() => policy.assertAllowed(StageTransitionTable.TABLE, from, to)).toThrow();
    }
  });

  it('refuses a name that is not a state, including names from the object prototype', () => {
    for (const bad of ['unknown', '', 'constructor', '__proto__', 'toString']) {
      expect(policy.isAllowed(StageTransitionTable.TABLE, bad, 'open')).toBe(false);
      expect(policy.isAllowed(StageTransitionTable.TABLE, 'locked', bad)).toBe(false);
    }
  });

  it('has a step test of its own: canMove is true only for a listed step and false for staying in the same state', () => {
    expect(StageTransitionTable.canMove('locked', 'open')).toBe(true);
    expect(StageTransitionTable.canMove('open', 'done')).toBe(true);
    expect(StageTransitionTable.canMove('done', 'done')).toBe(false);
    expect(StageTransitionTable.canMove('open', 'locked')).toBe(false);
  });
});
