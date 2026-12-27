/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/progress-rules.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-IN-01
 * @story US-CUS03-004
 * @contract API-PRG-04 (owned by US-CUS02-005)
 * @tc      TC-CUS03-004-P01, TC-CUS03-004-P02, TC-CUS03-004-P03, TC-CUS03-004-P04, TC-CUS03-004-P05, TC-CUS03-004-P06, TC-CUS03-004-P07, TC-CUS03-004-P08, TC-CUS03-004-P09, TC-CUS03-004-P10, TC-CUS03-004-S01, TC-CUS03-004-S02, TC-CUS03-004-S03
 * @slice 4  @action new  @kind test
 *
 * In plain words: the tip rules of the story over HTTP on the progress save (API-PRG-04) and the progress read (API-PRG-02): a seen tip is stored as seen and the stage is recalculated; a skipped tip stays "not seen" and keeps its stage open; going back to it makes it seen; a stage is done only when every tip is seen; a wrong state or tip number is refused naming the field; a save sent twice has no second effect; a seen tip cannot be changed back.
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildLearningWorld } from './learning-api.world.js';
import type { LearningWorld } from './learning-api.world.js';

let w: LearningWorld;
beforeEach(async () => { w = await buildLearningWorld(); });
afterEach(async () => w?.close());

const states = (res: { body: { data: { stages: Array<{ state: string }> } } }) => res.body.data.stages.map((s) => s.state);
const seen = async (lesson: string, tipIndex: number, token = 'kiosk-token') => { w.tickClock(1000); return w.save(lesson, { state: 'seen', tipIndex }, token); };
const skipped = async (lesson: string, tipIndex: number) => { w.tickClock(1000); return w.save(lesson, { state: 'skipped', tipIndex }); };
const tipRows = () => w.tips.rows.map((r) => [r.lesson_id, r.tip_index, r.state]);

describe('TC-CUS03-004-P01 and TC-CUS03-004-P02: a tip saved as seen or as skipped', () => {
  it('P01 a tip saved as seen is stored as seen and the stage is recalculated: the answer carries the stage state', async () => {
    const res = await seen('l1', 0);
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ lessonId: 'l1', state: 'seen', tipIndex: 0, stageState: 'open' });
    expect(tipRows()).toEqual([['l1', 0, 'seen']]);
    expect(w.stageRows.rows.map((r) => [r.stage_id, r.state])).toEqual([['s1', 'open']]);
  });

  it('P02 a tip saved as skipped is stored as skipped and the stage stays open', async () => {
    const res = await skipped('l1', 1);
    expect(res.status).toBe(200);
    expect(res.body.data.stageState).toBe('open');
    expect(tipRows()).toEqual([['l1', 1, 'skipped']]);
  });
});

describe('TC-CUS03-004-P03, TC-CUS03-004-P04 and TC-CUS03-004-P05: a skipped tip is not seen', () => {
  it('P03 a skipped tip that was not gone back to is not counted as seen in the summary: the lesson is not done and the tip is the next step', async () => {
    await seen('l1', 0); await skipped('l1', 1); await seen('l1', 2);
    const res = await w.read();
    expect(res.body.data.lessonsDone).toBe(0);
    expect(res.body.data.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 1 });
  });

  it('P04 the last tip with every tip seen marks the lesson done for this customer, and a finished-lesson save (state done) is kept as that tip seen', async () => {
    await seen('l1', 0); await seen('l1', 1); await seen('l1', 2);
    expect((await w.read()).body.data.lessonsDone).toBe(1);
    w.tickClock(1000);
    expect((await w.save('l2', { state: 'done', tipIndex: 1 })).status).toBe(200);
    expect(tipRows()).toContainEqual(['l2', 1, 'seen']);
  });

  it('P05 Not now on the skipped-tips notice leaves the stage open and not done', async () => {
    for (const i of [0, 2]) await seen('l1', i);
    await skipped('l1', 1);
    for (const i of [0, 1]) await seen('l2', i);
    expect(states(await w.read())).toEqual(['open', 'locked', 'locked']);
  });
});

describe('TC-CUS03-004-P06 and TC-CUS03-004-P07: going back to a skipped tip', () => {
  it('P06 a skipped tip saved as seen changes from skipped to seen, in the same row', async () => {
    await skipped('l1', 1);
    const before = w.tips.rows[0]?.id;
    expect((await seen('l1', 1)).status).toBe(200);
    expect(tipRows()).toEqual([['l1', 1, 'seen']]);
    expect(w.tips.rows[0]?.id).toBe(before);
  });

  it('P07 when every skipped tip is seen the stage is complete and the next stage opens', async () => {
    for (const i of [0, 2]) await seen('l1', i);
    await skipped('l1', 1);
    for (const i of [0, 1]) await seen('l2', i);
    expect(states(await w.read())).toEqual(['open', 'locked', 'locked']);
    const last = await seen('l1', 1);
    expect(last.body.data.stageState).toBe('done');
    expect(states(await w.read())).toEqual(['done', 'open', 'locked']);
  });
});

describe('TC-CUS03-004-P08, TC-CUS03-004-P09 and TC-CUS03-004-P10: Education, the next stage and the module', () => {
  it('P08 on an Education lesson a seen tip counts and a skipped tip is offered again before the stage is finished', async () => {
    await w.save('l3', { state: 'seen', tipIndex: 0 }, 'tenant2-token');
    w.tickClock(1000);
    await w.save('l3', { state: 'skipped', tipIndex: 1 }, 'tenant2-token');
    const res = await w.read('tenant2-token');
    expect(res.body.data.lessonsDone).toBe(0);
    expect(res.body.data.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 0 });
    expect(states(res)).toEqual(['open', 'open', 'open']);
  });

  it('P09 while Awareness has a skipped tip the next stage is not opened: a step in it is refused and Awareness is offered to be completed', async () => {
    for (const i of [0, 1, 2]) await seen('l1', i);
    await seen('l2', 0); await skipped('l2', 1);
    expect((await w.save('l3', { state: 'seen', tipIndex: 0 })).status).toBe(403);
    expect((await w.read()).body.data.next).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 1 });
  });

  it('P10 the module (a lesson) is complete only when all its tips are seen: two of three are not enough, the third completes it', async () => {
    await seen('l1', 0); await seen('l1', 1);
    expect((await w.read()).body.data.lessonsDone).toBe(0);
    await seen('l1', 2);
    expect((await w.read()).body.data.lessonsDone).toBe(1);
  });
});

describe('TC-CUS03-004-S01 a wrong state or tip number is refused', () => {
  it('S01 a state that is not seen, skipped or done and a tip number outside the lesson are refused 422 naming the field, and nothing is saved', async () => {
    const wrongState = await w.save('l1', { state: 'finished', tipIndex: 0 });
    expect(wrongState.status).toBe(422);
    expect(wrongState.body.fields.map((f: { field: string }) => f.field)).toEqual(['state']);
    for (const tipIndex of [3, 99, -1]) expect((await w.save('l1', { state: 'seen', tipIndex })).status).toBe(422);
    expect((await w.save('l1', { state: 'seen', tipIndex: 3 })).body.fields.map((f: { field: string }) => f.field)).toEqual(['tipIndex']);
    expect(w.tips.rows).toHaveLength(0);
    expect(w.progress.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-004-S02 a save sent twice has no second effect', () => {
  it('S02 the same Idempotency-Key twice gives the same answer once: one row, one move, the service is called once', async () => {
    const key = 'double-tap-key-0001';
    const first = await w.save('l1', { state: 'seen', tipIndex: 0 }, 'kiosk-token', key);
    w.tickClock(5000);
    const second = await w.save('l1', { state: 'seen', tipIndex: 0 }, 'kiosk-token', key);
    expect(second.status).toBe(200);
    expect(second.body).toEqual(first.body);
    expect(w.counters.saves).toBe(1);
    expect(tipRows()).toEqual([['l1', 0, 'seen']]);
  });

  it('S02 the same step with a new key (a retry) changes nothing either: the tip stays one row at the same time', async () => {
    await w.save('l1', { state: 'seen', tipIndex: 0 }, 'kiosk-token', 'retry-key-aaaaaaaa01');
    const stored = JSON.stringify(w.tips.rows);
    w.tickClock(5000);
    await w.save('l1', { state: 'seen', tipIndex: 0 }, 'kiosk-token', 'retry-key-aaaaaaaa02');
    expect(JSON.stringify(w.tips.rows)).toBe(stored);
  });

  it('S02 a save that fails after the tip is written leaves nothing half saved (one unit of work)', async () => {
    w.failStageOnce();
    const res = await w.save('l1', { state: 'seen', tipIndex: 0 });
    expect(res.status).toBe(500);
    expect(w.tips.rows).toHaveLength(0);
    expect(w.progress.rows).toHaveLength(0);
    expect(w.stageRows.rows).toHaveLength(0);
    expect((await w.save('l1', { state: 'seen', tipIndex: 0 })).status).toBe(200);
  });
});

describe('TC-CUS03-004-S03 a seen tip cannot be changed to an invalid state', () => {
  it('S03 seen to skipped is refused 409 with the standard body and the tip stays seen', async () => {
    await seen('l1', 0);
    const before = JSON.stringify(w.tips.rows);
    w.tickClock(1000);
    const res = await w.save('l1', { state: 'skipped', tipIndex: 0 });
    expect(res.status).toBe(409);
    expect(res.body.code).toBe('ILLEGAL_TRANSITION');
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(w.tips.rows)).toBe(before);
    expect(tipRows()).toEqual([['l1', 0, 'seen']]);
  });
});
