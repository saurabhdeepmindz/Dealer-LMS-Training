/**
 * @file    content-lesson-reader.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-16
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ContentLessonReader is the real class behind LessonReaderPort of the progress save: it finds a lesson of the tenant in the published programme (for its stage) and the published lesson (for its tip count), and gives nothing for a lesson that is unknown, hidden, not published or of another tenant, so the save answers the standard 404.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { isLessonView } from '../ports/lesson-reader.port.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { ContentLessonReader } from './content-lesson-reader.service.js';

const part = (partId: string, order: number) => ({ partId, name: 'Lesson ' + partId, order });
const programme = { version: 2, stages: [
  { stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [part('l1', 1), part('l2', 2)] },
  { stageId: 's2', name: 'Education', order: 2, hidden: true, parts: [part('l3', 1)] },
] };

let source: InMemoryProgrammeSource;
let published: Map<string, { tips: unknown[] }>;
let calls: string[];
let reader: ContentLessonReader;

beforeEach(() => {
  source = new InMemoryProgrammeSource();
  source.seed('t1', programme);
  source.seed('t2', { version: 1, stages: [{ stageId: 'x1', name: 'Other', order: 1, hidden: false, parts: [part('l9', 1)] }] });
  published = new Map([['t1|l1', { tips: [{}, {}, {}] }], ['t1|l3', { tips: [{}] }], ['t1|l2', { tips: [] }], ['t2|l9', { tips: [{}, {}] }]]);
  calls = [];
  reader = new ContentLessonReader({ programme: source, lessons: { readPublished: async (i) => { calls.push(`${i.tenantId}|${i.lessonId}`); return published.get(`${i.tenantId}|${i.lessonId}`); } } });
});

describe('ContentLessonReader.find', () => {
  it('gives the lesson, its stage and its tip count, in the shape LessonReaderPort needs', async () => {
    const found = await reader.find({ tenantId: 't1', lessonId: 'l1' });
    expect(found).toEqual({ lessonId: 'l1', stageId: 's1', tipCount: 3 });
    expect(isLessonView(found)).toBe(true);
  });

  it('gives nothing for an unknown lesson and does not read the published lesson for it', async () => {
    expect(await reader.find({ tenantId: 't1', lessonId: 'zz' })).toBeUndefined();
    expect(calls).toEqual([]);
  });

  it('gives nothing for a lesson of another tenant and for a lesson in a hidden stage', async () => {
    expect(await reader.find({ tenantId: 't1', lessonId: 'l9' })).toBeUndefined();
    expect(await reader.find({ tenantId: 't2', lessonId: 'l1' })).toBeUndefined();
    expect(await reader.find({ tenantId: 't1', lessonId: 'l3' })).toBeUndefined();
  });

  it('gives nothing for a lesson that is in the programme but not published, or published with no tip', async () => {
    published.delete('t1|l1');
    expect(await reader.find({ tenantId: 't1', lessonId: 'l1' })).toBeUndefined();
    expect(await reader.find({ tenantId: 't1', lessonId: 'l2' })).toBeUndefined();
  });

  it('fails closed: a programme that is not as the contract says, and a failure of either source, are not turned into a lesson', async () => {
    source.failNext(new Error('programme down'));
    await expect(reader.find({ tenantId: 't1', lessonId: 'l1' })).rejects.toThrow('programme down');
    const odd = new ContentLessonReader({ programme: { readPublished: async () => ({ version: 0 }) as never }, lessons: { readPublished: async () => ({ tips: [{}] }) } });
    await expect(odd.find({ tenantId: 't1', lessonId: 'l1' })).rejects.toThrow(/contract/);
    const down = new ContentLessonReader({ programme: source, lessons: { readPublished: async () => { throw new Error('lessons down'); } } });
    await expect(down.find({ tenantId: 't1', lessonId: 'l1' })).rejects.toThrow('lessons down');
  });

  it('refuses a missing tenant and a missing lesson id', async () => {
    await expect(reader.find({ tenantId: ' ', lessonId: 'l1' })).rejects.toThrow(/tenant/);
    await expect(reader.find({ tenantId: 't1', lessonId: '' })).rejects.toThrow(/lesson/);
  });
});
