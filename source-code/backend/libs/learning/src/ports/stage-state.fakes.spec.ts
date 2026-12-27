/**
 * @file    stage-state.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in for the stage state door answers as the port says (every answer passes the guards), works inside one tenant, can be told what to
 * return (seed) and can be told to fail once (failNext).
 */
import { describe, expect, it } from 'vitest';
import { isStageRefresh, isStageStates } from './stage-state.port.js';
import type { SavedStep } from './stage-state.port.js';
import { InMemoryStageState } from './stage-state.fakes.js';

const STAGES = [
  { stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] },
  { stageId: 'st2', name: 'Road', lessonIds: ['l3', 'l4'] },
];
const make = () => { const f = new InMemoryStageState(); f.seed('t1', STAGES); return f; };
const step = (lessonId: string, state: SavedStep['state'], tipIndex = 0): SavedStep => ({ lessonId, state, tipIndex });
const input = (steps: SavedStep[], tenantId = 't1') => ({ tenantId, customerId: 'c1', steps });

describe('InMemoryStageState.statesFor', () => {
  it('answers a fresh start: nothing done, the first stage open, the second locked, the next step is the first lesson', async () => {
    const out = await make().statesFor(input([]));
    expect(isStageStates(out)).toBe(true);
    expect(out).toMatchObject({ percent: 0, stagesStarted: 0, stagesTotal: 2, lessonsDone: 0, lessonsTotal: 4, next: { stageId: 'st1', lessonId: 'l1', tipIndex: 0 } });
    expect(out.stages.map((s) => s.state)).toEqual(['open', 'locked']);
  });

  it('counts done lessons, opens the next stage when one is done and names the next step with the tip reached', async () => {
    const out = await make().statesFor(input([step('l1', 'done'), step('l2', 'done'), step('l3', 'seen', 2)]));
    expect(isStageStates(out)).toBe(true);
    expect(out).toMatchObject({ percent: 50, stagesStarted: 2, lessonsDone: 2, next: { stageId: 'st2', lessonId: 'l3', tipIndex: 2 } });
    expect(out.stages.map((s) => s.state)).toEqual(['done', 'open']);
  });

  it('gives no next step when everything is done', async () => {
    const out = await make().statesFor(input(['l1', 'l2', 'l3', 'l4'].map((l) => step(l, 'done'))));
    expect(out).toMatchObject({ percent: 100, next: null });
    expect(out.stages.map((s) => s.state)).toEqual(['done', 'done']);
  });

  it('works inside one tenant: a tenant with no seed has no stages', async () => {
    const out = await make().statesFor(input([step('l1', 'done')], 't2'));
    expect(out).toMatchObject({ stagesTotal: 0, lessonsTotal: 0, percent: 0, stages: [], next: null });
  });

  it('fails once when told to, then answers again', async () => {
    const f = make();
    f.failNext(new Error('stage service down'));
    await expect(f.statesFor(input([]))).rejects.toThrow('stage service down');
    await expect(f.statesFor(input([]))).resolves.toBeDefined();
  });
});

describe('InMemoryStageState.refresh', () => {
  it('answers the stage of the lesson and its state, and keeps the call for a test to read', async () => {
    const f = make();
    const out = await f.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' });
    expect(isStageRefresh(out)).toBe(true);
    expect(out).toEqual({ stageId: 'st1', state: 'open' });
    expect(await f.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l3' })).toEqual({ stageId: 'st2', state: 'locked' });
    expect(f.refreshed.map((r) => r.lessonId)).toEqual(['l1', 'l3']);
  });

  it('refuses a lesson that is not in the tenant, and can be told to fail once', async () => {
    const f = make();
    await expect(f.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'zz' })).rejects.toThrow(/lesson/);
    await expect(f.refresh({ tenantId: 't2', customerId: 'c1', lessonId: 'l1' })).rejects.toThrow(/lesson/);
    f.failNext(new Error('down'));
    await expect(f.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' })).rejects.toThrow('down');
  });
});
