/**
 * @file    lesson-revisit-builder.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonRevisitBuilder turns the questions a customer missed into the lessons to look at again: one entry for each lesson with a count, in lesson order, holding lesson ids and counts only (never a right answer).
 */
import { describe, expect, it, vi } from 'vitest';
import { AssessmentPortStandIns } from '../ports/assessment-ports.fakes.js';
import { LessonRevisitBuilder } from './lesson-revisit-builder.service.js';

const make = () => {
  const stand = new AssessmentPortStandIns();
  const lessons = ['l-2', 'l-1', 'l-2', 'l-3'];
  stand.questionReader().seed('t1', lessons.map((lessonId, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId, vehicleType: 'generic', language: 'en', text: 'T', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 2 as const })));
  return { builder: new LessonRevisitBuilder(stand.questionReader()), reader: stand.questionReader() };
};
const ref = (n: number) => ({ questionId: `q-${n}`, version: 1 });

describe('LessonRevisitBuilder.build', () => {
  it('groups the missed questions by lesson and counts them, in lesson order', async () => {
    const { builder } = make();
    expect(await builder.build('t1', [ref(1), ref(2), ref(3)], 'en')).toEqual([{ lessonId: 'l-1', questionCount: 1 }, { lessonId: 'l-2', questionCount: 2 }]);
  });

  it('gives nothing, and asks nothing, when no question was missed', async () => {
    const { builder, reader } = make();
    const spy = vi.spyOn(reader, 'byVersions');
    expect(await builder.build('t1', [], 'en')).toEqual([]);
    expect(spy).not.toHaveBeenCalled();
  });

  it('keeps lesson ids and counts only: no answer, text or key', async () => {
    const { builder } = make();
    const out = await builder.build('t1', [ref(1), ref(4)], 'en');
    for (const row of out) expect(Object.keys(row).sort()).toEqual(['lessonId', 'questionCount']);
  });

  it('refuses a missing tenant, and fails closed when the bank cannot show a missed question', async () => {
    const { builder } = make();
    await expect(builder.build('', [ref(1)], 'en')).rejects.toThrow('a tenant is needed');
    await expect(builder.build('t1', [{ questionId: 'gone', version: 1 }], 'en')).rejects.toThrow('could not be read');
  });
});
