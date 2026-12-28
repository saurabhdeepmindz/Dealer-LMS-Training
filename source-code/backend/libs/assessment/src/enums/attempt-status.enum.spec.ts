/**
 * @file    attempt-status.enum.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptStatus is the fixed list of the five states of a quiz attempt (in progress, submitted, passed, not passed, closed); a name outside the list is not a status.
 */
import { describe, expect, it } from 'vitest';
import { ATTEMPT_STATUSES, AttemptStatus, isAttemptStatus } from './attempt-status.enum.js';

describe('AttemptStatus', () => {
  it('lists the five states in the order of the life of an attempt', () => {
    expect(ATTEMPT_STATUSES).toEqual(['in_progress', 'submitted', 'passed', 'not_passed', 'closed']);
    expect(AttemptStatus.IN_PROGRESS).toBe('in_progress');
    expect(AttemptStatus.SUBMITTED).toBe('submitted');
    expect(AttemptStatus.PASSED).toBe('passed');
    expect(AttemptStatus.NOT_PASSED).toBe('not_passed');
    expect(AttemptStatus.CLOSED).toBe('closed');
  });

  it('is frozen, so no code can add or change a state', () => {
    expect(Object.isFrozen(AttemptStatus)).toBe(true);
    expect(Object.isFrozen(ATTEMPT_STATUSES)).toBe(true);
  });

  it('knows a status by exact name only', () => {
    for (const good of ATTEMPT_STATUSES) expect(isAttemptStatus(good)).toBe(true);
    for (const bad of ['In_Progress', 'IN_PROGRESS', 'done', '', 'constructor', '__proto__', 'toString', null, undefined, 1, {}]) expect(isAttemptStatus(bad)).toBe(false);
  });
});
