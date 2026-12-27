/**
 * @file    lesson-progress.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-01
 * @tc      TC-CUS03-004-J01, TC-CUS03-004-J02, TC-CUS03-004-J03, TC-CUS03-004-J04, TC-CUS03-004-J05, TC-CUS03-004-J06, TC-CUS03-004-J07, TC-CUS03-004-J08, TC-CUS03-004-J09, TC-CUS03-004-J10, TC-CUS03-004-S02, TC-CUS03-004-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonProgressService keeps one row per tip (seen or skipped), moves a tip only by the allowed steps (a skipped tip may become seen, a seen tip never changes back), writes inside the caller's transaction and then asks the stage to recalculate, so a skipped tip stays "not seen" and a stage is done only when every tip is seen.
 */
import { describe, expect, it } from 'vitest';
import { IllegalTransitionException, StatusTransitionPolicy } from '@libs/core';
import { InMemoryLessonReader } from '../ports/lesson-reader.fakes.js';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { TipStepPolicy } from '../policies/tip-step.policy.js';
import { StageUnlockPolicy } from '../policies/stage-unlock.policy.js';
import { InMemoryStageStateRepository } from '../repositories/stage-state/in-memory.fakes.js';
import { InMemoryTipStateRepository } from '../repositories/tip-state/in-memory.fakes.js';
import { LessonProgressService } from './lesson-progress.service.js';
import { NextStepPicker } from './next-step-picker.service.js';
import { StageProgressService } from './stage-progress.service.js';

const T = { tenantId: 't1', customerId: 'c1' };
const parts = (ids: string[]) => ids.map((id, i) => ({ partId: id, name: `Lesson ${id}`, order: i + 1 }));

const build = async () => {
  const source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 1, stages: [{ stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: parts(['l1', 'l2']) }, { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: parts(['l3']) }] });
  const settings = new InMemoryProgrammeSettings();
  settings.seed('t1', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const lessons = new InMemoryLessonReader();
  lessons.seed('t1', [{ lessonId: 'l1', stageId: 's1', tipCount: 3 }, { lessonId: 'l2', stageId: 's1', tipCount: 2 }, { lessonId: 'l3', stageId: 's2', tipCount: 2 }]);
  const tips = new InMemoryTipStateRepository();
  const stageStates = new InMemoryStageStateRepository();
  const transitions = new StatusTransitionPolicy();
  let n = 0;
  let clock = Date.parse('2026-12-28T10:00:00.000Z');
  const unlock = new StageUnlockPolicy({ source, settings, states: stageStates, runner: { async run(check) { try { return { allowed: true as const, value: await check() }; } catch { return { allowed: false as const }; } } }, audit: { recordRefusal: async () => undefined } });
  const stages = new StageProgressService({ source, settings, lessons, tips, stageStates, unlock, transitions, picker: new NextStepPicker(), now: () => clock, newId: () => `id-${(n += 1)}` });
  const service = new LessonProgressService({ steps: new TipStepPolicy(), tips, transitions, stages, now: () => (clock += 1000), newId: () => `tip-${(n += 1)}` });
  const lesson = async (id: string) => (await lessons.find({ tenantId: 't1', lessonId: id })) as NonNullable<Awaited<ReturnType<typeof lessons.find>>>;
  const apply = async (id: string, state: string, tipIndex: number) => service.applyStep({ state, tipIndex }, await lesson(id), T);
  const stageOf = async () => (await stageStates.find('t1', 'c1', 's1'))?.state;
  return { service, tips, stageStates, stageRows: stageStates, apply, stageOf, lesson, stages };
};
const tipState = async (w: Awaited<ReturnType<typeof build>>, lessonId: string, i: number) => (await w.tips.find('t1', 'c1', lessonId, i))?.state;

describe('TC-CUS03-004-J01 a tip saved as seen is stored as seen and the stage is recalculated', () => {
  it('J01 the row says seen and the stage row of the lesson is written (open)', async () => {
    const w = await build();
    await w.apply('l1', 'seen', 0);
    expect(await tipState(w, 'l1', 0)).toBe('seen');
    expect(await w.stageOf()).toBe('open');
  });
});

describe('TC-CUS03-004-J02 a tip saved as skipped is stored as skipped and the stage stays open', () => {
  it('J02 the row says skipped and the stage is open, not done', async () => {
    const w = await build();
    await w.apply('l1', 'skipped', 0);
    expect(await tipState(w, 'l1', 0)).toBe('skipped');
    expect(await w.stageOf()).toBe('open');
  });
});

describe('TC-CUS03-004-J03 a skipped tip stays not seen and is not counted as seen', () => {
  it('J03 the summary counts no lesson done and the skipped tip is the next step', async () => {
    const w = await build();
    await w.apply('l1', 'seen', 0);
    await w.apply('l1', 'skipped', 1);
    await w.apply('l1', 'seen', 2);
    const out = await w.stages.statesFor({ ...T, steps: [] });
    expect(out.lessonsDone).toBe(0);
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 1 });
  });
});

describe('TC-CUS03-004-J04 the last tip seen with every tip seen finishes the lesson', () => {
  it('J04 every tip of the lesson seen counts the lesson done', async () => {
    const w = await build();
    for (const i of [0, 1, 2]) await w.apply('l1', 'seen', i);
    expect((await w.stages.statesFor({ ...T, steps: [] })).lessonsDone).toBe(1);
  });

  it('J04 a save of the finished lesson (state done) at its last tip is kept as that tip seen', async () => {
    const w = await build();
    await w.apply('l2', 'done', 1);
    expect(await tipState(w, 'l2', 1)).toBe('seen');
  });
});

describe('TC-CUS03-004-J05 Not now on the skipped-tips notice leaves the stage open', () => {
  it('J05 with a skipped tip left and every other tip seen the stage is open and not done', async () => {
    const w = await build();
    for (const i of [0, 2]) await w.apply('l1', 'seen', i);
    await w.apply('l1', 'skipped', 1);
    for (const i of [0, 1]) await w.apply('l2', 'seen', i);
    expect(await w.stageOf()).toBe('open');
  });
});

describe('TC-CUS03-004-J06 and TC-CUS03-004-J07: going back to a skipped tip', () => {
  it('J06 a skipped tip saved as seen changes the same row to seen (one row, same id)', async () => {
    const w = await build();
    await w.apply('l1', 'skipped', 1);
    const first = await w.tips.find('t1', 'c1', 'l1', 1);
    await w.apply('l1', 'seen', 1);
    const second = await w.tips.find('t1', 'c1', 'l1', 1);
    expect([second?.state, second?.id]).toEqual(['seen', first?.id]);
    expect(w.tips.rows.filter((r) => r.tip_index === 1)).toHaveLength(1);
  });

  it('J07 when every skipped tip is seen the stage is done and the next stage opens', async () => {
    const w = await build();
    for (const i of [0, 2]) await w.apply('l1', 'seen', i);
    await w.apply('l1', 'skipped', 1);
    for (const i of [0, 1]) await w.apply('l2', 'seen', i);
    await w.apply('l1', 'seen', 1);
    expect(await w.stageOf()).toBe('done');
    expect((await w.stages.statesFor({ ...T, steps: [] })).stages[1]?.state).toBe('open');
  });
});

describe('TC-CUS03-004-J08 and TC-CUS03-004-J09: a skipped tip is offered again', () => {
  it('J08 on the Education lesson a seen tip counts and a skipped tip is offered again before the stage is finished', async () => {
    const w = await build();
    await w.apply('l3', 'seen', 0);
    await w.apply('l3', 'skipped', 1);
    expect(await tipState(w, 'l3', 0)).toBe('seen');
    expect(await tipState(w, 'l3', 1)).toBe('skipped');
  });

  it('J09 while Awareness has a skipped tip the next stage stays locked and Awareness is offered to be completed', async () => {
    const w = await build();
    for (const i of [0, 1, 2]) await w.apply('l1', 'seen', i);
    await w.apply('l2', 'seen', 0);
    await w.apply('l2', 'skipped', 1);
    const out = await w.stages.statesFor({ ...T, steps: [] });
    expect(out.stages.map((s) => s.state)).toEqual(['open', 'locked']);
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 1 });
  });
});

describe('TC-CUS03-004-J10 a module is complete only when all its tips are seen', () => {
  it('J10 two tips of three seen is not complete; the third seen completes it', async () => {
    const w = await build();
    await w.apply('l1', 'seen', 0);
    await w.apply('l1', 'seen', 1);
    expect((await w.stages.statesFor({ ...T, steps: [] })).lessonsDone).toBe(0);
    await w.apply('l1', 'seen', 2);
    expect((await w.stages.statesFor({ ...T, steps: [] })).lessonsDone).toBe(1);
  });

  it('J10 a wrong state or a tip number outside the lesson is refused (422 naming the field) and nothing is saved', async () => {
    const w = await build();
    await expect(w.apply('l1', 'finished', 0)).rejects.toMatchObject({ code: 'VALIDATION_FAILED', status: 422 });
    await expect(w.apply('l1', 'seen', 3)).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(w.tips.rows).toHaveLength(0);
    expect(w.stageStates.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-004-S02 a save sent twice has no second effect', () => {
  it('S02 the same step twice leaves one row, the same time and the same stage row', async () => {
    const w = await build();
    await w.apply('l1', 'seen', 0);
    const once = JSON.stringify([w.tips.rows, w.stageStates.rows]);
    await w.apply('l1', 'seen', 0);
    expect(JSON.stringify([w.tips.rows, w.stageStates.rows])).toBe(once);
  });

  it('S02 a skipped tip sent twice is also one row and unchanged', async () => {
    const w = await build();
    await w.apply('l1', 'skipped', 0);
    const once = JSON.stringify(w.tips.rows);
    await w.apply('l1', 'skipped', 0);
    expect(JSON.stringify(w.tips.rows)).toBe(once);
  });
});

describe('TC-CUS03-004-S03 a seen tip cannot be changed to an invalid state', () => {
  it('S03 seen to skipped is refused by the status policy and the tip stays seen', async () => {
    const w = await build();
    await w.apply('l1', 'seen', 0);
    const before = JSON.stringify(w.tips.rows);
    await expect(w.apply('l1', 'skipped', 0)).rejects.toBeInstanceOf(IllegalTransitionException);
    expect(JSON.stringify(w.tips.rows)).toBe(before);
    expect(await tipState(w, 'l1', 0)).toBe('seen');
  });

  it('S03 the tenant and the customer must be given', async () => {
    const w = await build();
    await expect(w.service.applyStep({ state: 'seen', tipIndex: 0 }, await w.lesson('l1'), { tenantId: '', customerId: 'c1' })).rejects.toThrow(/tenant/);
    await expect(w.service.applyStep({ state: 'seen', tipIndex: 0 }, await w.lesson('l1'), undefined as never)).rejects.toThrow(/tenant/);
  });

  it('S03 rollback: when the stage recalculation fails after the tip write, the caller transaction undoes the tip write', async () => {
    const w = await build();
    const failing = new LessonProgressService({ steps: new TipStepPolicy(), tips: w.tips, transitions: new StatusTransitionPolicy(), stages: { refresh: async () => { throw new Error('stage write failed'); } }, now: () => 1, newId: () => 'x' });
    const transaction = async (work: () => Promise<void>) => {
      const before = [...w.tips.rows];
      try { await work(); } catch (e) { w.tips.rows.splice(0, w.tips.rows.length, ...before); throw e; }
    };
    await expect(transaction(async () => failing.applyStep({ state: 'seen', tipIndex: 0 }, await w.lesson('l1'), T))).rejects.toThrow(/stage write failed/);
    expect(w.tips.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-002-S01 a step in a locked stage is refused before anything is written (the stage lock)', () => {
  it('S01 the stage lock is asked first: a locked stage stops the step with no tip row and no stage row', async () => {
    const w = await build();
    const locked = new LessonProgressService({ steps: new TipStepPolicy(), tips: w.tips, transitions: new StatusTransitionPolicy(), stages: w.stages, locks: w.stages, now: () => 1, newId: () => 'x' });
    await expect(locked.applyStep({ state: 'seen', tipIndex: 0 }, await w.lesson('l3'), T)).rejects.toMatchObject({ code: 'ACCESS_DENIED', status: 403 });
    expect(w.tips.rows).toHaveLength(0);
    expect(w.stageRows.rows).toHaveLength(0);
    await locked.applyStep({ state: 'seen', tipIndex: 0 }, await w.lesson('l1'), T);
    expect(w.tips.rows).toHaveLength(1);
  });

  it('S01 an invalid step is refused (422) before the lock is asked, so the lock lookup is not spent on a bad request', async () => {
    const w = await build();
    let asked = 0;
    const svc = new LessonProgressService({ steps: new TipStepPolicy(), tips: w.tips, transitions: new StatusTransitionPolicy(), stages: w.stages, locks: { assertUnlocked: async () => { asked += 1; } }, now: () => 1, newId: () => 'x' });
    await expect(svc.applyStep({ state: 'nope', tipIndex: 0 }, await w.lesson('l1'), T)).rejects.toMatchObject({ code: 'VALIDATION_FAILED' });
    expect(asked).toBe(0);
  });
});
