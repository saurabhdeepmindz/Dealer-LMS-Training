/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-06
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

/** The columns of one row, as the table holds them. */
export interface QuizAttemptLessonRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly attempt_id: string;
  readonly lesson_id: string;
  readonly question_count: number;
}

export const QUIZ_ATTEMPT_LESSON_COLUMNS: readonly string[] = ['id', 'tenant_id', 'attempt_id', 'lesson_id', 'question_count'];
const TEXT_COLUMNS = ['id', 'tenant_id', 'attempt_id', 'lesson_id'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS06-007-BE-06 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class QuizAttemptLessonModel
 * In plain words: The record shape of the quiz_attempt_lesson table: a lesson to look at again and the number of wrong or skipped questions of that lesson, written at submit. It holds ids and a count only, never a right answer or a title; every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizAttemptLesson extends BaseModel {
  static readonly tableName = 'quiz_attempt_lesson';

  id!: string;
  attempt_id!: string;
  lesson_id!: string;
  question_count!: number;

  /** Makes a record from a row; refuses a missing value, a column that is not part of the table or a count that is not a whole number of 1 or more. */
  static from(row: QuizAttemptLessonRow): QuizAttemptLesson {
    if (typeof row !== 'object' || row === null) throw new Error('QuizAttemptLesson: the row is missing');
    const extra = Object.keys(row).filter((k) => !QUIZ_ATTEMPT_LESSON_COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`QuizAttemptLesson: the column ${extra[0]} is not part of a quiz attempt lesson record`);
    for (const f of TEXT_COLUMNS) if (!text(row[f])) throw new Error(`QuizAttemptLesson: ${f} is missing or invalid`);
    if (typeof row.question_count !== 'number' || !Number.isInteger(row.question_count) || row.question_count < 1) throw new Error('QuizAttemptLesson: question_count is invalid');
    return Object.assign(new QuizAttemptLesson(), row);
  }
}
