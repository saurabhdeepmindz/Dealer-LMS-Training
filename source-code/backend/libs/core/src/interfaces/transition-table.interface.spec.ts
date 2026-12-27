/**
 * @file    transition-table.interface.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-02
 * @tc      TC-PLT01-005-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a table of allowed status steps is written once, checked when it is made, and cannot be changed afterwards.
 */
import { describe, expect, it } from 'vitest';
import { defineTransitionTable } from './transition-table.interface.js';

describe('defineTransitionTable', () => {
  const table = () => defineTransitionTable('enrolment', { draft: ['active'], active: ['completed', 'cancelled'], completed: [], cancelled: [] });

  it('keeps the name and the allowed steps', () => {
    const t = table();
    expect(t.name).toBe('enrolment');
    expect(t.allowed.active).toEqual(['completed', 'cancelled']);
  });

  it('is frozen: a step cannot be added after the table is made', () => {
    const t = table();
    expect(Object.isFrozen(t)).toBe(true);
    expect(Object.isFrozen(t.allowed)).toBe(true);
    expect(() => (t.allowed.completed as string[]).push('draft')).toThrow();
  });

  it('copies its input: changing the source afterwards changes nothing', () => {
    const source: Record<string, string[]> = { a: ['b'], b: [] };
    const t = defineTransitionTable('x', source);
    source.b.push('a');
    expect(t.allowed.b).toEqual([]);
  });

  it('refuses a step to a status that is not itself listed', () => {
    expect(() => defineTransitionTable('x', { a: ['ghost'] })).toThrow(/ghost/);
  });

  it('refuses an empty table, an empty name and a step from a status to itself', () => {
    expect(() => defineTransitionTable('x', {})).toThrow();
    expect(() => defineTransitionTable('', { a: [] })).toThrow();
    expect(() => defineTransitionTable('x', { a: ['a'] })).toThrow();
  });
});
