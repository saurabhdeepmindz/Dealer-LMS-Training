/**
 * @file    routes-map.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-13
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the home, lesson, stage-complete and assessment addresses are written once in the address list, and the two addresses with a stage and a lesson are filled in with the ids encoded, so a hostile id cannot add a path part or markup.
 */
import { ROUTES, learnCompletePath, learnLessonPath } from '@/constants/addressMap';

describe('RoutesMap addresses of the learning screens', () => {
  it('names home, the lesson and stage-complete patterns and the assessment address, each once and starting with a slash', () => {
    expect(ROUTES.home).toBe('/home');
    expect(ROUTES.learnLesson).toBe('/learn/:stage/:lesson');
    expect(ROUTES.learnComplete).toBe('/learn/:stage/complete');
    expect(ROUTES.assessment).toBe('/assessment');
    const values = Object.values(ROUTES);
    expect(new Set(values).size).toBe(values.length);
  });
  it('fills in the lesson address with the stage and lesson ids', () => {
    expect(learnLessonPath('stage-1', 'lesson-2')).toBe('/learn/stage-1/lesson-2');
  });
  it('fills in the stage-complete address with the stage id', () => {
    expect(learnCompletePath('stage-1')).toBe('/learn/stage-1/complete');
  });
  it('encodes a hostile id so no path part, parameter or markup is added', () => {
    const out = learnLessonPath('a/../b', 'x?y=1"><script>');
    expect(out).toBe('/learn/a%2F..%2Fb/x%3Fy%3D1%22%3E%3Cscript%3E');
    expect(out).not.toMatch(/[<>"?]/);
    expect(learnCompletePath('a/b')).toBe('/learn/a%2Fb/complete');
  });
  it('refuses an empty id instead of making an address with a hole', () => {
    expect(() => learnLessonPath('', 'l1')).toThrow();
    expect(() => learnLessonPath('s1', '')).toThrow();
    expect(() => learnCompletePath('')).toThrow();
  });
});
