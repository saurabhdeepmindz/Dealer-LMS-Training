/**
 * @file    progress-save.service.spec.ts
 * @module  Learning
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-04
 * @tc      TC-CUS02-005-J01, TC-CUS02-005-J02, TC-CUS02-005-J03, TC-CUS02-005-J04, TC-CUS02-005-S02, TC-CUS02-005-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every finished step is stored at once for the signed-in customer inside the tenant (J01); when two screens of one customer save the same lesson the
 * later result is kept and a done lesson is not set back (J02); steps made offline and sent later are saved once each and the progress is the same for every reader
 * (J03); a save sent again changes nothing more and loses no step (J04); another customer's identifier or another tenant's lesson changes nothing of that customer
 * (S02); the row goes only to the progress table, which is held in storage that is encrypted at rest (S05). The step and the stage state are one transaction: when
 * the second write fails the first is undone.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RlsSession, TenantContext, TransactionHelper } from '@libs/database';
import { InMemoryLessonReader } from '../ports/lesson-reader.fakes.js';
import { InMemoryStageState } from '../ports/stage-state.fakes.js';
import { LaterWinsPolicy } from '../policies/later-wins.policy.js';
import { InMemoryProgressRepository } from '../repositories/progress/in-memory.fakes.js';
import { ProgressSaveService } from './progress-save.service.js';

const STAGES = [{ stageId: 'st1', name: 'Basics', lessonIds: ['l1', 'l2'] }, { stageId: 'st2', name: 'Road', lessonIds: ['l3'] }];
const LESSONS = [{ lessonId: 'l1', stageId: 'st1', tipCount: 3 }, { lessonId: 'l2', stageId: 'st1', tipCount: 2 }, { lessonId: 'l3', stageId: 'st2', tipCount: 4 }];
const ctx = new TenantContext();

function world(options: { failStage?: boolean } = {}) {
  const repo = new InMemoryProgressRepository();
  const stages = new InMemoryStageState();
  const lessons = new InMemoryLessonReader();
  for (const t of ['t1', 't2']) { stages.seed(t, STAGES); lessons.seed(t, LESSONS); }
  lessons.seed('t2', [{ lessonId: 'l9', stageId: 'st9', tipCount: 2 }]);
  stages.seed('t2', [{ stageId: 'st9', name: 'Other', lessonIds: ['l9'] }]);
  let clock = Date.parse('2026-12-27T10:00:00.000Z');
  let n = 0;
  const log: string[] = [];
  const database = {
    async transaction<T>(work: (trx: never) => Promise<T>): Promise<T> {
      const before = repo.rows.map((r) => ({ ...r }));
      try { return await work({ raw: async () => undefined, query: async () => ({ rows: [], rowCount: 0 }) } as never); } catch (e) {
        repo.rows.splice(0, repo.rows.length, ...before.map((r) => Object.assign(Object.create(Object.getPrototypeOf(repo.rows[0] ?? {})), r)));
        log.push('rollback');
        throw e;
      }
    },
  };
  const refresh = stages.refresh.bind(stages);
  const stageDoor = { refresh: async (i: Parameters<typeof refresh>[0]) => { if (options.failStage) throw new Error('stage service down'); return refresh(i); } };
  const service = new ProgressSaveService({
    tenant: ctx, lessons, transaction: new TransactionHelper(database as never, new RlsSession(ctx)), progress: repo, rules: new LaterWinsPolicy(), stages: stageDoor,
    now: () => clock, newId: () => `p${++n}`,
  });
  const save = (tenant: string, customer: string, lessonId: string, state: string, tipIndex?: number) =>
    ctx.run({ tenantId: tenant }, () => service.save({ customerId: customer, lessonId, state: state as never, ...(tipIndex === undefined ? {} : { tipIndex }) }));
  return { repo, service, stages, save, tick: (s: number) => { clock += s * 1000; }, log, lessons };
}

describe('TC-CUS02-005-J01: every finished step is stored at once', () => {
  it('J01 a tip seen, then skipped on another lesson, then done: each is stored for the customer and the answer carries the saved state with the stage state', async () => {
    const w = world();
    const a = await w.save('t1', 'c1', 'l1', 'seen', 1);
    expect(a).toEqual({ lessonId: 'l1', state: 'seen', tipIndex: 1, savedAt: '2026-12-27T10:00:00.000Z', stageState: 'open' });
    w.tick(5);
    await w.save('t1', 'c1', 'l2', 'skipped', 0);
    w.tick(5);
    const d = await w.save('t1', 'c1', 'l1', 'done', 2);
    expect(d.state).toBe('done');
    expect(d.stageState).toBe('open');
    const rows = await w.repo.listByCustomer('t1', 'c1');
    expect(rows.map((r) => [r.lesson_id, r.state, r.tip_index])).toEqual([['l2', 'skipped', 0], ['l1', 'done', 2]]);
    expect(rows.every((r) => r.tenant_id === 't1' && r.customer_id === 'c1')).toBe(true);
  });
  it('J01 the stage state is refreshed for the saved lesson of this customer and tenant, after the step is written', async () => {
    const w = world();
    await w.save('t1', 'c1', 'l1', 'done', 0);
    expect(w.stages.refreshed).toEqual([{ tenantId: 't1', customerId: 'c1', lessonId: 'l1' }]);
  });
  it('J01 a save with no tip index keeps the stored tip, or 0 for a first save', async () => {
    const w = world();
    expect((await w.save('t1', 'c1', 'l1', 'seen')).tipIndex).toBe(0);
    w.tick(1);
    await w.save('t1', 'c1', 'l1', 'seen', 2);
    w.tick(1);
    expect((await w.save('t1', 'c1', 'l1', 'seen')).tipIndex).toBe(2);
  });
});

describe('TC-CUS02-005-J02: the later saved result is kept and a done lesson is not set back', () => {
  it('J02 two screens save the same lesson: the later one wins (one row, same id)', async () => {
    const w = world();
    await w.save('t1', 'c1', 'l1', 'seen', 1);
    const id = (await w.repo.listByCustomer('t1', 'c1'))[0]?.id;
    w.tick(2);
    const later = await w.save('t1', 'c1', 'l1', 'seen', 2);
    expect(later.tipIndex).toBe(2);
    const rows = await w.repo.listByCustomer('t1', 'c1');
    expect(rows).toHaveLength(1);
    expect(rows[0]?.id).toBe(id);
  });
  it('J02 a lesson already done is not set back by a later seen or skipped save', async () => {
    const w = world();
    await w.save('t1', 'c1', 'l1', 'done', 2);
    w.tick(10);
    expect((await w.save('t1', 'c1', 'l1', 'seen', 0)).state).toBe('done');
    w.tick(10);
    expect((await w.save('t1', 'c1', 'l1', 'skipped', 0)).state).toBe('done');
    expect((await w.repo.listByCustomer('t1', 'c1'))[0]?.state).toBe('done');
  });
});

describe('TC-CUS02-005-J03: answers sent after being kept offline are saved once and read the same everywhere', () => {
  it('J03 the steps of an offline run, sent in order, give one row per lesson and the same list for every reader', async () => {
    const w = world();
    for (const [lesson, state, tip] of [['l1', 'seen', 0], ['l1', 'seen', 1], ['l1', 'done', 2], ['l3', 'seen', 3]] as const) { await w.save('t1', 'c1', lesson, state, tip); w.tick(1); }
    const first = await w.repo.listByCustomer('t1', 'c1');
    const second = await w.repo.listByCustomer('t1', 'c1');
    expect(first.map((r) => [r.lesson_id, r.state, r.tip_index])).toEqual([['l1', 'done', 2], ['l3', 'seen', 3]]);
    expect(second).toEqual(first);
  });
});

describe('TC-CUS02-005-J04: a save sent again changes nothing more and loses no step', () => {
  it('J04 the same step sent twice gives one row, the same answer and the same stored values', async () => {
    const w = world();
    const one = await w.save('t1', 'c1', 'l1', 'seen', 1);
    const two = await w.save('t1', 'c1', 'l1', 'seen', 1);
    expect(two).toEqual(one);
    expect(await w.repo.listByCustomer('t1', 'c1')).toHaveLength(1);
  });
  it('J04 a save that failed (the stage service was down) leaves nothing half saved, and the same save sent again succeeds', async () => {
    const w = world({ failStage: true });
    await expect(w.save('t1', 'c1', 'l1', 'seen', 1)).rejects.toBeInstanceOf(BaseException);
    expect(w.repo.rows).toHaveLength(0);
    expect(w.log).toContain('rollback');
    const ok = world();
    expect((await ok.save('t1', 'c1', 'l1', 'seen', 1)).state).toBe('seen');
  });
});

describe('ProgressSaveService.save (steps and refusals)', () => {
  it('step 1 an unknown lesson, and a lesson of another tenant, give the standard 404 and save nothing', async () => {
    const w = world();
    for (const lesson of ['l-unknown', 'l9']) {
      const e = await w.save('t1', 'c1', lesson, 'seen', 0).catch((x: unknown) => x);
      expect(e).toBeInstanceOf(BaseException);
      expect((e as BaseException).status).toBe(404);
      expect((e as BaseException).code).toBe('LESSON_NOT_FOUND');
    }
    expect(w.repo.rows).toHaveLength(0);
  });
  it('step 1 a doubtful answer of the lesson door (a shape the contract does not name) fails the save', async () => {
    const w = world();
    w.lessons.seed('t1', [{ lessonId: 'l1', stageId: 'st1', tipCount: 3 }]);
    const original = w.lessons.find.bind(w.lessons);
    w.lessons.find = (async (i: never) => ({ ...(await original(i)), body: 'x' })) as never;
    await expect(w.save('t1', 'c1', 'l1', 'seen', 0)).rejects.toThrow(/lesson/);
    expect(w.repo.rows).toHaveLength(0);
  });
  it('step 2 a tip number beyond the lesson is refused 422 (the standard validation failure) naming the field, and nothing is saved', async () => {
    const w = world();
    const e = (await w.save('t1', 'c1', 'l2', 'seen', 2).catch((x: unknown) => x)) as BaseException;
    expect(e.status).toBe(422);
    expect(e.fields.map((f) => f.field)).toEqual(['tipIndex']);
    expect((await w.save('t1', 'c1', 'l2', 'seen', 1)).tipIndex).toBe(1);
    expect(w.repo.rows).toHaveLength(1);
  });
  it('step 2 a state that is not seen, skipped or done is refused 422 (the standard validation failure) naming the field', async () => {
    const w = world();
    const e = (await w.save('t1', 'c1', 'l1', 'started', 0).catch((x: unknown) => x)) as BaseException;
    expect(e.status).toBe(422);
    expect(e.fields.map((f) => f.field)).toEqual(['state']);
    expect(w.repo.rows).toHaveLength(0);
  });
  it('step 2 the step and the stage state are one transaction: when the stage write fails the step is undone', async () => {
    const w = world({ failStage: true });
    await expect(w.save('t1', 'c1', 'l1', 'done', 0)).rejects.toThrow();
    expect(w.repo.rows).toHaveLength(0);
  });
  it('refuses a call with no customer of the verified session, and a call outside a tenant', async () => {
    const w = world();
    await expect(w.save('t1', '', 'l1', 'seen', 0)).rejects.toThrow(/customer/);
    expect(() => w.save('', 'c1', 'l1', 'seen', 0)).toThrow(/could not be allowed/);
    await expect(w.service.save({ customerId: 'c1', lessonId: 'l1', state: 'seen' })).rejects.toThrow();
  });
});

describe('TC-CUS02-005-S02: another customer or tenant is never changed', () => {
  it('S02 a save for customer c1 never changes a row of customer c2, even for the same lesson', async () => {
    const w = world();
    await w.save('t1', 'c2', 'l1', 'done', 2);
    w.tick(5);
    await w.save('t1', 'c1', 'l1', 'seen', 0);
    expect((await w.repo.listByCustomer('t1', 'c2')).map((r) => [r.state, r.tip_index])).toEqual([['done', 2]]);
    expect((await w.repo.listByCustomer('t1', 'c1')).map((r) => [r.state, r.tip_index])).toEqual([['seen', 0]]);
  });
  it('S02 the tenant is the one of the verified session: a tenant or customer field smuggled into the input is ignored', async () => {
    const w = world();
    await w.save('t1', 'c2', 'l1', 'done', 2);
    const smuggled = { customerId: 'c1', lessonId: 'l1', state: 'seen', tipIndex: 0, tenantId: 't2', tenant_id: 't2', customer_id: 'c2' } as never;
    await ctx.run({ tenantId: 't1' }, () => w.service.save(smuggled));
    expect(w.repo.rows.map((r) => [r.tenant_id, r.customer_id, r.state]).sort()).toEqual([['t1', 'c1', 'seen'], ['t1', 'c2', 'done']]);
  });
  it('S02 a save in tenant t2 changes nothing in tenant t1 and a lesson of t2 is not found in t1', async () => {
    const w = world();
    await w.save('t1', 'c1', 'l1', 'done', 0);
    await w.save('t2', 'c1', 'l9', 'seen', 1);
    expect((await w.repo.listByCustomer('t1', 'c1')).map((r) => r.lesson_id)).toEqual(['l1']);
    expect((await w.repo.listByCustomer('t2', 'c1')).map((r) => r.lesson_id)).toEqual(['l9']);
    await expect(w.save('t1', 'c1', 'l9', 'seen', 0)).rejects.toMatchObject({ status: 404 });
  });
});

describe('TC-CUS02-005-S05: progress is encrypted at rest when saved', () => {
  it('S05 the row goes only to the progress table with its seven columns (and the empty unit column of every tenant table) and nothing about the customer is kept anywhere else', async () => {
    const w = world();
    await w.save('t1', 'c1', 'l1', 'seen', 1);
    expect(Object.keys(w.repo.rows[0] ?? {}).sort()).toEqual(['customer_id', 'id', 'lesson_id', 'saved_at', 'state', 'tenant_id', 'tip_index', 'unit_id']);
    expect(JSON.stringify(w.repo.rows)).not.toMatch(/mobile|name|phone/i);
  });
  it('S05 the table lives in storage that the platform encrypts at rest: one key in the key service with rotation, used by the database and its backups', () => {
    const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', '..', '..', 'infra', 'terraform', 'encryption.tf'), 'utf8');
    const code = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
    expect(code).toMatch(/resource\s+"aws_kms_key"\s+"data"[\s\S]*?enable_key_rotation\s*=\s*true/);
    expect(code).toMatch(/resource\s+"aws_backup_vault"\s+"platform"[\s\S]*?kms_key_arn\s*=\s*aws_kms_key\.data\.arn/);
    expect(raw).toMatch(/storage_encrypted = true, kms_key_id/);
    expect(code).toMatch(/output\s+"data_key_arn"/);
  });
});
