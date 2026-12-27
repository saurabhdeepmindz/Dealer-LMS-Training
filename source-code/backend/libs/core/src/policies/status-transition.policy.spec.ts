/**
 * @file    status-transition.policy.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-01
 * @tc      TC-PLT01-005-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a status changes only by a step the table allows; any other change is refused and the item is left as it was.
 */
import { describe, expect, it } from 'vitest';
import { defineTransitionTable } from '../interfaces/transition-table.interface.js';
import { IllegalTransitionException } from '../errors/illegal-transition.exception.js';
import { StatusTransitionPolicy } from './status-transition.policy.js';

const TABLE = defineTransitionTable('enrolment', { draft: ['active'], active: ['completed', 'cancelled'], completed: [], cancelled: [] });
const policy = new StatusTransitionPolicy();

describe('StatusTransitionPolicy.assertAllowed', () => {
  it('lets an allowed step pass', () => {
    expect(() => policy.assertAllowed(TABLE, 'draft', 'active')).not.toThrow();
    expect(() => policy.assertAllowed(TABLE, 'active', 'cancelled')).not.toThrow();
  });

  it('refuses a step that is not in the table with IllegalTransitionException (409)', () => {
    expect(() => policy.assertAllowed(TABLE, 'draft', 'completed')).toThrow(IllegalTransitionException);
    try {
      policy.assertAllowed(TABLE, 'completed', 'draft');
      expect.unreachable();
    } catch (e) {
      expect((e as IllegalTransitionException).status).toBe(409);
      expect((e as IllegalTransitionException).detail).toEqual({ table: 'enrolment', from: 'completed', to: 'draft' });
    }
  });

  it('refuses a step from a final status, to the same status, and from or to an unknown status', () => {
    expect(() => policy.assertAllowed(TABLE, 'completed', 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, 'active', 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, 'ghost', 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, 'draft', 'ghost')).toThrow(IllegalTransitionException);
  });

  it('is not fooled by names from the object prototype', () => {
    expect(() => policy.assertAllowed(TABLE, 'constructor', 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, '__proto__', 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, 'draft', 'toString')).toThrow(IllegalTransitionException);
  });

  it('does not change anything: the item status and the table stay as they were after a refusal', () => {
    const item = { status: 'draft' };
    try {
      policy.assertAllowed(TABLE, item.status, 'completed');
    } catch {
      /* refused */
    }
    expect(item.status).toBe('draft');
    expect(TABLE.allowed.draft).toEqual(['active']);
  });

  it('refuses when the statuses are not text', () => {
    expect(() => policy.assertAllowed(TABLE, undefined as unknown as string, 'active')).toThrow(IllegalTransitionException);
    expect(() => policy.assertAllowed(TABLE, 'draft', 5 as unknown as string)).toThrow(IllegalTransitionException);
  });
});

describe('StatusTransitionPolicy.isAllowed', () => {
  it('answers true or false without throwing', () => {
    expect(policy.isAllowed(TABLE, 'draft', 'active')).toBe(true);
    expect(policy.isAllowed(TABLE, 'draft', 'completed')).toBe(false);
  });
});
