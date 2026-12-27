/**
 * @file    tip-transition.table.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: TipTransitionTable lists the only steps a tip may take: not started to seen or skipped, skipped to seen; seen is final, so a seen tip never goes back to skipped. Every other step and any name that is not a tip state is refused.
 */
import { describe, expect, it } from 'vitest';
import { StatusTransitionPolicy } from '@libs/core';
import { TipTransitionTable } from './tip-transition.table.js';

const policy = new StatusTransitionPolicy();

describe('TipTransitionTable', () => {
  it('names the table and lists not started to seen or skipped, skipped to seen, and nothing from seen', () => {
    expect(TipTransitionTable.TABLE.name).toBe('tip_state');
    expect(TipTransitionTable.TABLE.allowed).toEqual({ not_started: ['seen', 'skipped'], skipped: ['seen'], seen: [] });
  });

  it('is frozen: nobody can add a step at run time', () => {
    expect(Object.isFrozen(TipTransitionTable.TABLE)).toBe(true);
    expect(Object.isFrozen(TipTransitionTable.TABLE.allowed)).toBe(true);
    expect(() => (TipTransitionTable.TABLE.allowed.seen as string[]).push('skipped')).toThrow();
  });

  it('allows the three listed steps through the platform status policy', () => {
    for (const [from, to] of [['not_started', 'seen'], ['not_started', 'skipped'], ['skipped', 'seen']] as const) expect(policy.isAllowed(TipTransitionTable.TABLE, from, to)).toBe(true);
  });

  it('refuses seen to skipped and seen to not started, skipped to not started: seen is final', () => {
    for (const [from, to] of [['seen', 'skipped'], ['seen', 'not_started'], ['skipped', 'not_started']] as const) {
      expect(policy.isAllowed(TipTransitionTable.TABLE, from, to)).toBe(false);
      expect(() => policy.assertAllowed(TipTransitionTable.TABLE, from, to)).toThrow();
    }
  });

  it('refuses a name that is not a tip state, including names from the object prototype and the lesson state done', () => {
    for (const bad of ['done', '', 'constructor', '__proto__', 'hasOwnProperty']) {
      expect(policy.isAllowed(TipTransitionTable.TABLE, bad, 'seen')).toBe(false);
      expect(policy.isAllowed(TipTransitionTable.TABLE, 'not_started', bad)).toBe(false);
    }
  });

  it('canMove is true only for a listed step; staying in the same state is no step', () => {
    expect(TipTransitionTable.canMove('skipped', 'seen')).toBe(true);
    expect(TipTransitionTable.canMove('seen', 'seen')).toBe(false);
    expect(TipTransitionTable.canMove('seen', 'skipped')).toBe(false);
  });
});
