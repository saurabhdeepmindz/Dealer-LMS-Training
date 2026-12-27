/**
 * @file    lesson-reader.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stand-in for the lesson door answers as the port says (every answer passes the guard), works inside one tenant (a lesson of another tenant is
 * not found), answers nothing for an unknown lesson, can be told what to return (seed) and can be told to fail once (failNext).
 */
import { describe, expect, it } from 'vitest';
import { isLessonView } from './lesson-reader.port.js';
import { InMemoryLessonReader } from './lesson-reader.fakes.js';

const LESSONS = [{ lessonId: 'l1', stageId: 'st1', tipCount: 3 }, { lessonId: 'l2', stageId: 'st1', tipCount: 5 }];
const make = () => { const f = new InMemoryLessonReader(); f.seed('t1', LESSONS); return f; };

describe('InMemoryLessonReader.find', () => {
  it('answers the seeded lesson, and the answer passes the guard', async () => {
    const out = await make().find({ tenantId: 't1', lessonId: 'l2' });
    expect(out).toEqual({ lessonId: 'l2', stageId: 'st1', tipCount: 5 });
    expect(isLessonView(out)).toBe(true);
  });
  it('answers nothing for an unknown lesson and for a lesson that belongs to another tenant', async () => {
    const f = make();
    expect(await f.find({ tenantId: 't1', lessonId: 'l9' })).toBeUndefined();
    expect(await f.find({ tenantId: 't2', lessonId: 'l1' })).toBeUndefined();
  });
  it('gives a copy: changing the answer does not change the stand-in', async () => {
    const f = make();
    const out = (await f.find({ tenantId: 't1', lessonId: 'l1' })) as { tipCount: number };
    out.tipCount = 99;
    expect((await f.find({ tenantId: 't1', lessonId: 'l1' }))?.tipCount).toBe(3);
  });
  it('fails once when told to, then answers again', async () => {
    const f = make();
    f.failNext(new Error('content service down'));
    await expect(f.find({ tenantId: 't1', lessonId: 'l1' })).rejects.toThrow('content service down');
    await expect(f.find({ tenantId: 't1', lessonId: 'l1' })).resolves.toBeDefined();
  });
});

describe('InMemoryLessonReader.seed', () => {
  it('refuses a lesson that is not as the contract says', () => {
    expect(() => new InMemoryLessonReader().seed('t1', [{ lessonId: 'l1', stageId: 'st1', tipCount: 0 }])).toThrow();
  });
  it('replaces what a tenant held before', async () => {
    const f = make();
    f.seed('t1', [{ lessonId: 'l7', stageId: 'st9', tipCount: 2 }]);
    expect(await f.find({ tenantId: 't1', lessonId: 'l1' })).toBeUndefined();
    expect((await f.find({ tenantId: 't1', lessonId: 'l7' }))?.stageId).toBe('st9');
  });
});
