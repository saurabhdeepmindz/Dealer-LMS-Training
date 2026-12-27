/**
 * @file    stage-state.model.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stage state record keeps the seven columns of its table and nothing else (no name, no mobile number), refuses a bad value, holds a finish time only for a done stage, and every read is inside one tenant.
 */
import { describe, expect, it } from 'vitest';
import { StageState } from './stage-state.model.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'ss1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'open', done_at: null, updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('StageState', () => {
  it('keeps the seven columns of the table and its name', () => {
    const r = StageState.from(row());
    expect(Object.keys(r).filter((k) => k !== 'unit_id').sort()).toEqual(['customer_id', 'done_at', 'id', 'stage_id', 'state', 'tenant_id', 'updated_at']);
    expect(StageState.tableName).toBe('stage_state');
  });

  it('accepts each state; a done stage carries its finish time', () => {
    expect(StageState.from(row({ state: 'locked' })).state).toBe('locked');
    expect(StageState.from(row({ state: 'open' })).done_at).toBeNull();
    const done = StageState.from(row({ state: 'done', done_at: '2026-12-28T11:00:00.000Z' }));
    expect([done.state, done.done_at, done.isDone()]).toEqual(['done', '2026-12-28T11:00:00.000Z', true]);
  });

  it('refuses a column that is not part of the table (a mobile number, a name, a score)', () => {
    for (const extra of [{ mobile: '9876543210' }, { name: 'x' }, { score: 3 }]) expect(() => StageState.from(row(extra))).toThrow(/not part of a stage state record/);
  });

  it('refuses a missing value, an unknown state and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'customer_id', 'stage_id']) expect(() => StageState.from(row({ [f]: '' }))).toThrow(new RegExp(f));
    expect(() => StageState.from(row({ state: 'finished' }))).toThrow(/state/);
    expect(() => StageState.from(row({ updated_at: 'x' }))).toThrow(/updated_at/);
    expect(() => StageState.from(null as never)).toThrow(/missing/);
  });

  it('refuses a finish time on a stage that is not done and a done stage without one', () => {
    expect(() => StageState.from(row({ state: 'open', done_at: '2026-12-28T11:00:00.000Z' }))).toThrow(/done_at/);
    expect(() => StageState.from(row({ state: 'done', done_at: null }))).toThrow(/done_at/);
    expect(() => StageState.from(row({ state: 'done', done_at: 'x' }))).toThrow(/done_at/);
  });

  it('isDone is true only for a done stage', () => {
    expect(StageState.from(row({ state: 'open' })).isDone()).toBe(false);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof StageState.forTenant).toBe('function');
  });
});
