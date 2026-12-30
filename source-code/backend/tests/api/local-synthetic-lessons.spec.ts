/**
 * @file    local-synthetic-lessons.spec.ts
 * @module  Tests
 * @fix     DEF-CUS-036
 *
 * In plain words: the made-up lessons of a local run are refused anywhere else, and in `local` every one is as the contracts say.
 */
import { describe, expect, it } from 'vitest';
import { localStandIn, seedSyntheticLessons } from '../../libs/local-stand-ins/src/index.js';

const stands = () => ({
  programme: localStandIn('local', 'ProgrammeSourcePort'),
  lessons: localStandIn('local', 'LessonReaderPort'),
  content: localStandIn('local', 'PublishedLessonSourcePort'),
  models: localStandIn('local', 'VehicleModelSourcePort'),
});

describe('synthetic lessons', () => {
  it.each(['test', 'staging', 'production', 'LOCAL', '', undefined])('are refused when APP_ENV is %j, and nothing is put on the stand-ins', async (appEnv) => {
    const s = stands();
    expect(() => seedSyntheticLessons(appEnv, 't1', s)).toThrow(/APP_ENV/);
    expect((await s.programme.readPublished({ tenantId: 't1' })).stages).toEqual([]);
  });

  it('give each part of the programme a lesson with its tips, for that tenant only', async () => {
    const s = stands();
    seedSyntheticLessons('local', 't1', s);
    const { stages } = await s.programme.readPublished({ tenantId: 't1' });
    const ids = stages.flatMap((stage) => stage.parts.map((part) => part.partId));
    expect(ids).toHaveLength(3);
    for (const lessonId of ids) {
      const view = await s.lessons.find({ tenantId: 't1', lessonId });
      const content = await s.content.readPublished({ tenantId: 't1', lessonId });
      expect(content?.tips).toHaveLength(view?.tipCount ?? 0);
      expect(await s.content.readPublished({ tenantId: 't2', lessonId })).toBeUndefined();
    }
    expect(await s.models.listPublished({ tenantId: 't1' })).toHaveLength(2);
  });
});
