/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-lesson-reader.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-16
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import type { LessonFindInput, LessonReaderPort, LessonView } from '../ports/lesson-reader.port.js';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import type { ProgrammeSourcePort } from '../ports/programme-source.port.js';

/**
 * Class RTM: ST-CUS03-003-BE-16 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class ContentLessonReader
 * In plain words: The real class behind LessonReaderPort (the progress save of EPIC-CUS-02): it finds a lesson of the tenant. The stage of the lesson comes from the published programme (ContentProgrammeSource) and the tip count from the published lesson; a lesson that is unknown, in a hidden stage, not published, without a tip or of another tenant gives nothing, so the save answers the standard 404. A failure of a source is not hidden here.
 * @dependencies ContentProgrammeSource (ST-CUS03-001-BE-10); PublishedLessonSourcePort.readPublished (ST-CUS03-003-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */

/** What the reader needs of the published lessons (PublishedLessonSourcePort of the content library satisfies it): the tips of the lesson, or nothing. */
export interface LessonTipSource {
  readPublished(input: { readonly tenantId: string; readonly lessonId: string }): Promise<{ readonly tips: readonly unknown[] } | undefined>;
}

export interface ContentLessonReaderDeps {
  readonly programme: Pick<ProgrammeSourcePort, 'readPublished'>;
  readonly lessons: LessonTipSource;
}

export class ContentLessonReader implements LessonReaderPort {
  constructor(private readonly deps: ContentLessonReaderDeps) {}

  async find(input: LessonFindInput): Promise<LessonView | undefined> {
    if (typeof input?.tenantId !== 'string' || input.tenantId.trim() === '') throw new Error('ContentLessonReader: the tenant is missing');
    if (typeof input.lessonId !== 'string' || input.lessonId.trim() === '') throw new Error('ContentLessonReader: the lesson id is missing');
    const programme = await this.deps.programme.readPublished({ tenantId: input.tenantId });
    if (!isPublishedProgramme(programme)) throw new Error('ContentLessonReader: the programme is not as the contract says');
    const stage = programme.stages.find((s) => !s.hidden && s.parts.some((p) => p.partId === input.lessonId));
    if (stage === undefined) return undefined;
    const lesson = await this.deps.lessons.readPublished({ tenantId: input.tenantId, lessonId: input.lessonId });
    if (lesson === undefined || !Array.isArray(lesson.tips) || lesson.tips.length < 1) return undefined;
    return { lessonId: input.lessonId, stageId: stage.stageId, tipCount: lesson.tips.length };
  }
}
