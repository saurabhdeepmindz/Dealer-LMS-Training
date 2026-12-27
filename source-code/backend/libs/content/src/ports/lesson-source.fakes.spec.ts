/**
 * @file    lesson-source.fakes.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: InMemoryLessonSource stands in for the owner epic's published lessons: it answers as PublishedLessonSourcePort says from what a test seeds, keeps tenants apart (a lesson of another tenant is never found), can be told to fail or give a chosen answer once, and refuses to be seeded with a lesson the contract would not accept.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryLessonSource } from './lesson-source.fakes.js';
import { isPublishedLessonContent } from './lesson-source.port.js';

const tip = { index: 0, kind: 'tip', heading: { en: 'Brakes' }, text: { en: 'Check the brakes.' } } as const;
const lesson = (id: string) => ({ lessonId: id, stageId: 's1', name: 'Lesson ' + id, defaultLanguage: 'en', vehicle: false, tips: [tip] });

describe('InMemoryLessonSource', () => {
  it('gives the lesson seeded for the tenant, in the shape of the contract', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1'), lesson('l2')]);
    const found = await s.readPublished({ tenantId: 't1', lessonId: 'l2' });
    expect(isPublishedLessonContent(found)).toBe(true);
    expect(found?.lessonId).toBe('l2');
  });

  it('gives nothing for an unknown lesson, for a tenant nothing was seeded for and for a lesson of another tenant', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1')]);
    s.seed('t2', [lesson('l9')]);
    expect(await s.readPublished({ tenantId: 't1', lessonId: 'zz' })).toBeUndefined();
    expect(await s.readPublished({ tenantId: 't3', lessonId: 'l1' })).toBeUndefined();
    expect(await s.readPublished({ tenantId: 't1', lessonId: 'l9' })).toBeUndefined();
  });

  it('gives a copy: a change to the answer does not change what is held', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1')]);
    const first = await s.readPublished({ tenantId: 't1', lessonId: 'l1' });
    (first as { name: string }).name = 'changed';
    expect((await s.readPublished({ tenantId: 't1', lessonId: 'l1' }))?.name).toBe('Lesson l1');
  });

  it('replaces what was held for the tenant when it is seeded again', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1')]);
    s.seed('t1', [lesson('l2')]);
    expect(await s.readPublished({ tenantId: 't1', lessonId: 'l1' })).toBeUndefined();
  });

  it('refuses to be seeded with a lesson that is not as the contract says, a lesson id given twice and a missing tenant', () => {
    const s = new InMemoryLessonSource();
    expect(() => s.seed('t1', [{ ...lesson('l1'), tips: [] }])).toThrow(/not as the contract says/);
    expect(() => s.seed('t1', [lesson('l1'), lesson('l1')])).toThrow(/given twice/);
    expect(() => s.seed(' ', [lesson('l1')])).toThrow(/tenant/);
  });

  it('fails once when told to, then answers again', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1')]);
    s.failNext(new Error('store down'));
    await expect(s.readPublished({ tenantId: 't1', lessonId: 'l1' })).rejects.toThrow('store down');
    expect((await s.readPublished({ tenantId: 't1', lessonId: 'l1' }))?.lessonId).toBe('l1');
  });

  it('gives one chosen answer once, so a test can show that a caller refuses a bad answer', async () => {
    const s = new InMemoryLessonSource();
    s.seed('t1', [lesson('l1')]);
    s.answerNext({ found: { lessonId: 'bad' } as never });
    expect(await s.readPublished({ tenantId: 't1', lessonId: 'l1' })).toEqual({ lessonId: 'bad' });
    expect((await s.readPublished({ tenantId: 't1', lessonId: 'l1' }))?.name).toBe('Lesson l1');
  });
});
