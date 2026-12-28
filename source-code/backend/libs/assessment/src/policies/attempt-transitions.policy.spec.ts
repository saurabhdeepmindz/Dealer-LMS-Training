/**
 * @file    attempt-transitions.policy.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-11
 * @tc      TC-CUS06-005-S08 (and the supporting unit test of the table)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptTransitions is the written table of the allowed changes of the status of an attempt: In progress to Submitted or Closed, and Submitted to Passed or Not passed. S08: the platform status policy reads this table and refuses every other move with the standard 409 error, so the status never changes in a way the table does not list.
 */
import { describe, expect, it } from 'vitest';
import { IllegalTransitionException, StatusTransitionPolicy } from '@libs/core';
import { ATTEMPT_STATUSES } from '../enums/attempt-status.enum.js';
import { AttemptTransitions } from './attempt-transitions.policy.js';

const transitions = new AttemptTransitions(new StatusTransitionPolicy());
const ALLOWED: Array<[string, string]> = [['in_progress', 'submitted'], ['in_progress', 'closed'], ['submitted', 'passed'], ['submitted', 'not_passed']];

describe('AttemptTransitions', () => {
  it('writes the table: four allowed moves and no way out of passed, not passed and closed', () => {
    const t = transitions.table();
    expect(t.name).toBe('quiz-attempt');
    expect(t.allowed).toEqual({ in_progress: ['submitted', 'closed'], submitted: ['passed', 'not_passed'], passed: [], not_passed: [], closed: [] });
    expect(Object.isFrozen(t)).toBe(true);
    expect(Object.isFrozen(t.allowed)).toBe(true);
  });

  it('TC-CUS06-005-S08 accepts exactly the four listed moves', () => {
    for (const [from, to] of ALLOWED) expect(() => transitions.assertAllowed(from, to)).not.toThrow();
  });

  it('TC-CUS06-005-S08 refuses every other move between the five statuses with the standard 409 error', () => {
    const isListed = (f: string, t: string): boolean => ALLOWED.some(([a, b]) => a === f && b === t);
    let refused = 0;
    for (const from of ATTEMPT_STATUSES) {
      for (const to of ATTEMPT_STATUSES) {
        if (isListed(from, to)) continue;
        let thrown: unknown;
        try { transitions.assertAllowed(from, to); } catch (e) { thrown = e; }
        expect(thrown, `${from} to ${to}`).toBeInstanceOf(IllegalTransitionException);
        expect((thrown as IllegalTransitionException).status).toBe(409);
        refused += 1;
      }
    }
    expect(refused).toBe(21);
  });

  it('TC-CUS06-005-S08 refuses a name outside the list, a name from the object prototype and a move to itself', () => {
    for (const [from, to] of [['in_progress', 'passed'], ['constructor', 'submitted'], ['submitted', '__proto__'], ['archived', 'closed'], ['passed', 'passed']]) {
      expect(() => transitions.assertAllowed(from, to), `${from} to ${to}`).toThrow(IllegalTransitionException);
    }
  });

  it('the refusal carries the table name and the two statuses for the log, never anything about the customer', () => {
    try { transitions.assertAllowed('passed', 'submitted'); } catch (e) {
      expect((e as IllegalTransitionException).detail).toEqual({ table: 'quiz-attempt', from: 'passed', to: 'submitted' });
    }
  });
});
