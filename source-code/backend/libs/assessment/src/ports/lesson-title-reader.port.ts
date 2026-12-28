/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/lesson-title-reader.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-09
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/** A lesson id with its title in the asked language. */
export interface LessonTitle {
  readonly lessonId: string;
  readonly title: string;
}

/**
 * Class RTM: ST-CUS06-005-BE-09 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class LessonTitleReaderPort
 * In plain words: The door to the lesson content epic: the title of each lesson in the customer's language (lesson id and title only).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LessonTitleReaderPort {
  /** The titles of the given lessons in the language; a lesson with no title is left out. */
  titles(tenantId: string, lessonIds: readonly string[], language: string): Promise<LessonTitle[]>;
}

export const LESSON_TITLE_METHODS = ['titles'] as const;

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

export const isLessonTitle = (v: unknown): v is LessonTitle => typeof v === 'object' && v !== null && text((v as LessonTitle).lessonId) && text((v as LessonTitle).title);

export const isLessonTitleReaderPort = (v: unknown): v is LessonTitleReaderPort => typeof v === 'object' && v !== null && typeof (v as Record<string, unknown>).titles === 'function';
