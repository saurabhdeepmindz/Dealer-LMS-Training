/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-05
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */
import type { QuestionReaderPort, QuestionRef } from '../ports/question-reader.port.js';

/** One lesson to look at again, with how many of the missed questions belong to it. */
export interface LessonToRevisit {
  readonly lessonId: string;
  readonly questionCount: number;
}

/**
 * Class RTM: ST-CUS06-005-BE-05 | US-CUS06-005 | none | criteria AC-SEC-CUS-12-02
 * @class LessonRevisitBuilder
 * In plain words: Groups the wrong and skipped questions by lesson and counts them. It keeps lesson ids and counts only, never a right answer.
 * @dependencies QuestionReaderPort.byVersions (ST-CUS06-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonRevisitBuilder {
  constructor(private readonly questions: Pick<QuestionReaderPort, 'byVersions'>) {}

  async build(tenantId: string, missed: readonly QuestionRef[], language: string): Promise<LessonToRevisit[]> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('LessonRevisitBuilder.build: a tenant is needed');
    if (missed.length === 0) return [];
    const views = await this.questions.byVersions(tenantId, missed, language);
    const counts = new Map<string, number>();
    for (const m of missed) {
      const v = views.find((x) => x.questionId === m.questionId && x.version === m.version);
      if (!v) throw new Error('LessonRevisitBuilder.build: a missed question could not be read from the question bank');
      counts.set(v.lessonId, (counts.get(v.lessonId) ?? 0) + 1);
    }
    return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([lessonId, questionCount]) => ({ lessonId, questionCount }));
  }
}
