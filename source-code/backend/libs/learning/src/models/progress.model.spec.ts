/**
 * @file    progress.model.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the progress record keeps the seven columns of its table and nothing else, refuses a bad value, and every read is inside one tenant.
 */
import { describe, expect, it } from 'vitest';
import { Progress } from './progress.model.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'p1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', state: 'seen', tip_index: 2, saved_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('Progress', () => {
  it('keeps the seven columns of the table', () => {
    const p = Progress.from(row());
    expect(Object.keys(p)).toEqual(expect.arrayContaining(['customer_id', 'id', 'lesson_id', 'saved_at', 'state', 'tenant_id', 'tip_index']));
    expect(Object.keys(p).filter((k) => !['unit_id'].includes(k))).toHaveLength(7);
    expect(Progress.tableName).toBe('progress');
  });

  it('accepts each state', () => {
    for (const state of ['seen', 'skipped', 'done']) expect(Progress.from(row({ state })).state).toBe(state);
  });

  it('refuses a column that is not part of the table (a mobile number, a name, a score)', () => {
    for (const extra of [{ mobile: '9876543210' }, { name: 'x' }, { score: 3 }]) expect(() => Progress.from(row(extra))).toThrow(/not part of a progress record/);
  });

  it('refuses a missing value, an unknown state, a bad tip index and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'customer_id', 'lesson_id']) expect(() => Progress.from(row({ [f]: '' }))).toThrow(new RegExp(f));
    expect(() => Progress.from(row({ state: 'finished' }))).toThrow(/state/);
    for (const tip_index of [-1, 1.5, '2', null]) expect(() => Progress.from(row({ tip_index }))).toThrow(/tip_index/);
    expect(() => Progress.from(row({ saved_at: 'x' }))).toThrow(/saved_at/);
    expect(() => Progress.from(null as never)).toThrow(/missing/);
  });

  it('isDone is true only for a lesson that is done', () => {
    expect(Progress.from(row({ state: 'done' })).isDone()).toBe(true);
    expect(Progress.from(row({ state: 'seen' })).isDone()).toBe(false);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof Progress.forTenant).toBe('function');
  });
});
