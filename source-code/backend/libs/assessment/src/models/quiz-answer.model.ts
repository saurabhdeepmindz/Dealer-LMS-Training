/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-answer.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-05
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

/** The columns of one row, as the table holds them. */
export interface QuizAnswerRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly attempt_id: string;
  readonly question_id: string;
  readonly question_version: number;
  readonly number: number;
  readonly option_chosen: number | null;
  readonly skipped: boolean;
  readonly answered_at: string | null;
}

export const QUIZ_ANSWER_COLUMNS: readonly string[] = ['id', 'tenant_id', 'attempt_id', 'question_id', 'question_version', 'number', 'option_chosen', 'skipped', 'answered_at'];
const TEXT_COLUMNS = ['id', 'tenant_id', 'attempt_id', 'question_id'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const positive = (v: unknown): boolean => typeof v === 'number' && Number.isInteger(v) && v >= 1;

/**
 * Class RTM: ST-CUS06-007-BE-05 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class QuizAnswerModel
 * In plain words: The record shape of the quiz_answer table: one row for each question of an attempt, made empty at the draw, with the question version, the number on the screen and the option chosen (1 to 3 or none). It never holds the right option; it keeps the columns of the table and nothing else, and every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizAnswer extends BaseModel {
  static readonly tableName = 'quiz_answer';

  id!: string;
  attempt_id!: string;
  question_id!: string;
  question_version!: number;
  number!: number;
  option_chosen!: number | null;
  skipped!: boolean;
  answered_at!: string | null;

  /** Makes an answer record from a row; refuses a missing value, a column that is not part of the table, an option outside 1 to 3 or a skipped row that holds an option. */
  static from(row: QuizAnswerRow): QuizAnswer {
    if (typeof row !== 'object' || row === null) throw new Error('QuizAnswer: the row is missing');
    const extra = Object.keys(row).filter((k) => !QUIZ_ANSWER_COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`QuizAnswer: the column ${extra[0]} is not part of a quiz answer record`);
    for (const f of TEXT_COLUMNS) if (!text(row[f])) throw new Error(`QuizAnswer: ${f} is missing or invalid`);
    if (!positive(row.question_version)) throw new Error('QuizAnswer: question_version is invalid');
    if (!positive(row.number)) throw new Error('QuizAnswer: number is invalid');
    if (row.option_chosen !== null && ![1, 2, 3].includes(row.option_chosen as number)) throw new Error('QuizAnswer: option_chosen must be 1, 2, 3 or none');
    if (typeof row.skipped !== 'boolean') throw new Error('QuizAnswer: skipped is invalid');
    if (row.skipped && row.option_chosen !== null) throw new Error('QuizAnswer: a skipped question holds no option');
    if (row.answered_at !== null && (typeof row.answered_at !== 'string' || Number.isNaN(Date.parse(row.answered_at)))) throw new Error('QuizAnswer: answered_at is not a valid date');
    return Object.assign(new QuizAnswer(), row);
  }

  /** True only when an option is chosen. */
  isAnswered(): boolean {
    return this.option_chosen !== null;
  }
}
