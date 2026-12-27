/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-lock.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-IN-01
 * @story US-CUS03-002
 * @contract API-PRG-02, API-PRG-04
 * @tc      TC-CUS03-002-P01, TC-CUS03-002-P02, TC-CUS03-002-P03, TC-CUS03-002-P04, TC-CUS03-002-P05, TC-CUS03-002-P06, TC-CUS03-002-P07, TC-CUS03-002-P08, TC-CUS03-002-P09, TC-CUS03-002-P10, TC-CUS03-002-P11, TC-CUS03-002-P12, TC-CUS03-002-S01, TC-CUS03-002-S02, TC-CUS03-002-S03, TC-CUS03-002-S04
 * @slice 2  @action new  @kind test
 *
 * In plain words: the stage rules of the story over HTTP, on the progress read (API-PRG-02) and the progress save (API-PRG-04) of the running world: only the first stage is open at the start, a locked stage is refused on a direct call, an order that is switched off opens every stage, the next step names where to go on, a stage with a skipped tip is not done, a done stage is not changed by review, the same progress shows on another device, the stage is recalculated on the server, and a module that is switched off does not hold a stage open.
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PROGRESS_READ_PERMISSION } from '../../apps/customer-api/src/controllers/programme/progress.controller.js';
import { buildLearningWorld } from './learning-api.world.js';
import type { LearningWorld } from './learning-api.world.js';

let w: LearningWorld;
beforeEach(async () => { w = await buildLearningWorld(); });
afterEach(async () => w?.close());

const states = (res: { body: { data: { stages: Array<{ state: string }> } } }) => res.body.data.stages.map((s) => s.state);
const ALL = ['l1', 'l2', 'l3', 'l4'];

describe('TC-CUS03-002-P01 and TC-CUS03-002-P06: a customer with no progress', () => {
  it('P01 the first stage is open and the other two are locked', async () => {
    const res = await w.read();
    expect(res.status).toBe(200);
    expect(states(res)).toEqual(['open', 'locked', 'locked']);
    expect(res.body.data.stages.map((s: { stageId: string }) => s.stageId)).toEqual(['s1', 's2', 's3']);
  });

  it('P06 only the first stage is open and the next step is the first lesson at its first tip', async () => {
    const res = await w.read();
    expect(res.body.data.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 0 });
    expect([res.body.data.percent, res.body.data.stagesStarted, res.body.data.stagesTotal]).toEqual([0, 0, 3]);
  });
});

describe('TC-CUS03-002-P02 and TC-CUS03-002-S01: a locked stage does not open', () => {
  it('P02 a step saved in a locked stage is refused 403 and nothing is stored; the stages stay as they were', async () => {
    const res = await w.save('l3', { state: 'seen', tipIndex: 0 });
    expect(res.status).toBe(403);
    expect(w.tips.rows).toHaveLength(0);
    expect(w.progress.rows).toHaveLength(0);
    expect(states(await w.read())).toEqual(['open', 'locked', 'locked']);
  });

  it('S01 the refusal has the standard body with no stage name or reason, and a refusal entry is written to the audit trail', async () => {
    const res = await w.save('l3', { state: 'seen', tipIndex: 0 });
    expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(res.body)).not.toMatch(/locked|stage|Education|s2|order/i);
    expect(w.refusals.filter((r) => r.what === 'stage_locked')).toEqual([{ what: 'stage_locked', actorId: 'c1', tenantId: 't1' }]);
  });

  it('S01 the second stage cannot be reached by skipping the first one with the last stage either', async () => {
    expect((await w.save('l4', { state: 'seen', tipIndex: 0 })).status).toBe(403);
    expect(w.tips.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-002-P03 the tenant has turned the unlock order off', () => {
  it('P03 no stage is locked and a step can be saved in any stage', async () => {
    const res = await w.read('tenant2-token');
    expect(states(res)).toEqual(['open', 'open', 'open']);
    expect((await w.save('l4', { state: 'seen', tipIndex: 0 }, 'tenant2-token')).status).toBe(200);
  });
});

describe('TC-CUS03-002-P04, TC-CUS03-002-P05 and TC-CUS03-002-P06: the next step and a skipped tip', () => {
  it('P04 with progress the next step names the lesson and the tip to continue at', async () => {
    await w.save('l1', { state: 'seen', tipIndex: 0 });
    w.tickClock(1000);
    await w.save('l1', { state: 'seen', tipIndex: 1 });
    expect((await w.read()).body.data.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 2 });
  });

  it('P05 a stage with a skipped tip is not shown as done and the skipped tip is offered again', async () => {
    await w.seeAll(['l1']);
    w.tickClock(1000);
    await w.save('l2', { state: 'seen', tipIndex: 0 });
    w.tickClock(1000);
    await w.save('l2', { state: 'skipped', tipIndex: 1 });
    const res = await w.read();
    expect(states(res)).toEqual(['open', 'locked', 'locked']);
    expect(res.body.data.next).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 1 });
  });
});

describe('TC-CUS03-002-P07, TC-CUS03-002-P08 and TC-CUS03-002-P09: every stage done', () => {
  it('P07 every stage is done, the percent is 100 and the next step is none, so the certificate follows', async () => {
    await w.seeAll(ALL);
    w.certificate.seed('t1', 'c1', true);
    const res = await w.read();
    expect(states(res)).toEqual(['done', 'done', 'done']);
    expect([res.body.data.percent, res.body.data.next, res.body.data.certificateEarned]).toEqual([100, null, true]);
  });

  it('P08 with every stage done the next step is the certificate (none in the stages), and no stage is locked', async () => {
    await w.seeAll(ALL);
    expect((await w.read()).body.data.next).toBeNull();
    expect((await w.save('l3', { state: 'seen', tipIndex: 0 })).status).toBe(200);
  });

  it('P09 a finished stage opened for review is not changed: saving a tip again stores nothing new and the stage stays done', async () => {
    await w.seeAll(ALL);
    const before = JSON.stringify([w.tips.rows, w.stageRows.rows]);
    w.tickClock(5000);
    expect((await w.save('l1', { state: 'seen', tipIndex: 0 })).status).toBe(200);
    expect(JSON.stringify([w.tips.rows, w.stageRows.rows])).toBe(before);
    expect(states(await w.read())).toEqual(['done', 'done', 'done']);
  });
});

describe('TC-CUS03-002-P10 and TC-CUS03-002-P11: saved on one device, shown on another, worked out on the server', () => {
  it('P10 progress saved with one token shows the same on another session of the same customer, and not for another customer', async () => {
    await w.seeAll(['l1']);
    const a = await w.read('kiosk-token');
    const b = await w.read('phone-token');
    expect(b.body).toEqual(a.body);
    expect(states(await w.read('other-token'))).toEqual(['open', 'locked', 'locked']);
    expect((await w.read('other-token')).body.data.lessonsDone).toBe(0);
  });

  it('P11 the stage state is recalculated by the server: the save answer carries it, and a typed state or percent in the body is refused 422', async () => {
    await w.seeAll(['l1']);
    w.tickClock(1000);
    await w.save('l2', { state: 'seen', tipIndex: 0 });
    w.tickClock(1000);
    const last = await w.save('l2', { state: 'seen', tipIndex: 1 });
    expect(last.body.data.stageState).toBe('done');
    const typed = await w.save('l2', { state: 'seen', tipIndex: 1, stageState: 'done', percent: 100 });
    expect(typed.status).toBe(422);
    expect(states(await w.read())).toEqual(['done', 'open', 'locked']);
  });
});

describe('TC-CUS03-002-P12 a module that is not switched on does not hold the stage open', () => {
  it('P12 with the module off, Education is done when its own lesson is seen and Assessment opens', async () => {
    await w.seeAll(['l1', 'l2', 'l3']);
    const res = await w.read();
    expect(states(res)).toEqual(['done', 'done', 'open']);
    expect(res.body.data.lessonsTotal).toBe(4);
  });

  it('P12 with the module switched on it is counted and holds the stage open until it is seen', async () => {
    w.settings.seed('t1', { unlockInOrder: true, modulesOn: ['hazard_scenarios'], modelsCovered: [] });
    await w.seeAll(['l1', 'l2', 'l3']);
    expect(states(await w.read())).toEqual(['done', 'open', 'locked']);
    await w.seeAll(['hz']);
    expect(states(await w.read())).toEqual(['done', 'done', 'open']);
  });
});

describe('TC-CUS03-002-S02 and TC-CUS03-002-S03: the read carries no personal field and fails closed', () => {
  it('S02 the read is marked not to be stored and holds no number, name, customer or tenant', async () => {
    await w.seeAll(['l1']);
    const res = await w.read();
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
    expect(JSON.stringify(res.body)).not.toMatch(/mobile|customerId|customer_id|tenantId|tenant_id|"c1"|"t1"|Awareness|Lesson/);
  });

  it('S03 a failed setting lookup refuses the read with the standard 403 and shows no stage as open', async () => {
    w.settings.failNext(new Error('tenant settings store down'));
    const res = await w.read();
    expect(res.status).toBe(403);
    expect(JSON.stringify(res.body)).not.toMatch(/stage|open|percent/);
  });

  it('S03 a failed programme lookup refuses a save in the same way and stores nothing', async () => {
    w.source.failNext(new Error('content store down'));
    const res = await w.save('l1', { state: 'seen', tipIndex: 0 });
    expect(res.status).toBe(403);
    expect(w.tips.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-002-S04 an idle session ends and the next programme call is refused', () => {
  it('S04 after the idle time the token no longer works: the read and the save are refused 401 and nothing is read or stored', async () => {
    await w.seeAll(['l1']);
    const stored = JSON.stringify(w.tips.rows);
    w.expire('kiosk-token');
    expect((await w.read('kiosk-token')).status).toBe(401);
    expect((await w.save('l2', { state: 'seen', tipIndex: 0 }, 'kiosk-token')).status).toBe(401);
    expect(JSON.stringify(w.tips.rows)).toBe(stored);
    expect((await w.read('phone-token')).status).toBe(200);
  });

  it('S04 a caller without the right is refused 403 and the permission is named on the route', async () => {
    expect((await w.read('norights-token')).status).toBe(403);
    expect(PROGRESS_READ_PERMISSION).toBe('customer.progress.read');
  });
});
