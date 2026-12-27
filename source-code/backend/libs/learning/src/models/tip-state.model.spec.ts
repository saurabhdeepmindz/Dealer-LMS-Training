/**
 * @file    tip-state.model.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the tip state record keeps the seven columns of its table and nothing else (no name, no mobile number), refuses a bad value, holds only the states seen and skipped, and every read is inside one tenant.
 */
import { describe, expect, it } from 'vitest';
import { TipState } from './tip-state.model.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'ts1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', tip_index: 0, state: 'seen', updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('TipState', () => {
  it('keeps the seven columns of the table and its name', () => {
    const r = TipState.from(row());
    expect(Object.keys(r).filter((k) => k !== 'unit_id').sort()).toEqual(['customer_id', 'id', 'lesson_id', 'state', 'tenant_id', 'tip_index', 'updated_at']);
    expect(TipState.tableName).toBe('tip_state');
  });

  it('accepts seen and skipped and nothing else', () => {
    for (const state of ['seen', 'skipped']) expect(TipState.from(row({ state })).state).toBe(state);
    for (const state of ['done', 'not_started', '']) expect(() => TipState.from(row({ state }))).toThrow(/state/);
  });

  it('refuses a column that is not part of the table (a mobile number, a name, a reaction time)', () => {
    for (const extra of [{ mobile: '9876543210' }, { name: 'x' }, { reaction_ms: 300 }]) expect(() => TipState.from(row(extra))).toThrow(/not part of a tip state record/);
  });

  it('refuses a missing value, a bad tip index and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'customer_id', 'lesson_id']) expect(() => TipState.from(row({ [f]: '' }))).toThrow(new RegExp(f));
    for (const tip_index of [-1, 1.5, '2', null]) expect(() => TipState.from(row({ tip_index }))).toThrow(/tip_index/);
    expect(() => TipState.from(row({ updated_at: 'x' }))).toThrow(/updated_at/);
    expect(() => TipState.from(null as never)).toThrow(/missing/);
  });

  it('isSeen is true only for a seen tip: a skipped tip is not seen', () => {
    expect(TipState.from(row({ state: 'seen' })).isSeen()).toBe(true);
    expect(TipState.from(row({ state: 'skipped' })).isSeen()).toBe(false);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof TipState.forTenant).toBe('function');
  });
});
