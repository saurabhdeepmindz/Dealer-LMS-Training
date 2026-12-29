/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-04
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind model
 */
import { BaseModel } from '@libs/database';
import { isAttemptStatus } from '../enums/attempt-status.enum.js';
import type { AttemptStatusValue } from '../enums/attempt-status.enum.js';

/** The columns of one row, as the table holds them. Dates are text in the form of an ISO date; the result columns are null until the attempt is scored. */
export interface QuizAttemptRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly customer_id: string;
  /** Null for an attempt made before the column existed. */
  readonly dealer_id?: string | null;
  readonly status: AttemptStatusValue;
  readonly question_count: number;
  readonly pass_mark_pct: number;
  readonly language: string;
  readonly started_at: string;
  readonly submitted_at: string | null;
  readonly correct_count: number | null;
  readonly wrong_count: number | null;
  readonly skipped_count: number | null;
  readonly passed: boolean | null;
}

export const QUIZ_ATTEMPT_COLUMNS: readonly string[] = ['id', 'tenant_id', 'customer_id', 'dealer_id', 'status', 'question_count', 'pass_mark_pct', 'language', 'started_at', 'submitted_at', 'correct_count', 'wrong_count', 'skipped_count', 'passed'];
const TEXT_COLUMNS = ['id', 'tenant_id', 'customer_id', 'language'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const date = (v: unknown): boolean => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const count = (v: unknown): boolean => v === null || (typeof v === 'number' && Number.isInteger(v) && v >= 0);

/**
 * Class RTM: ST-CUS06-007-BE-04 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class QuizAttemptModel
 * In plain words: The record shape of the quiz_attempt table: one row for each attempt of a customer, with the question count and the pass mark copied at the start. It keeps the columns of the table and nothing else (no answer key, no mobile number, no score sent by a device); every read goes through the tenant filter (BaseModel.forTenant).
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizAttempt extends BaseModel {
  static readonly tableName = 'quiz_attempt';

  id!: string;
  customer_id!: string;
  dealer_id?: string | null;
  status!: AttemptStatusValue;
  question_count!: number;
  pass_mark_pct!: number;
  language!: string;
  started_at!: string;
  submitted_at!: string | null;
  correct_count!: number | null;
  wrong_count!: number | null;
  skipped_count!: number | null;
  passed!: boolean | null;

  /** Makes an attempt record from a row; refuses a missing value, a column that is not part of the table, an unknown status or a bad date or count. */
  static from(row: QuizAttemptRow): QuizAttempt {
    if (typeof row !== 'object' || row === null) throw new Error('QuizAttempt: the row is missing');
    const extra = Object.keys(row).filter((k) => !QUIZ_ATTEMPT_COLUMNS.includes(k));
    if (extra.length > 0) throw new Error(`QuizAttempt: the column ${extra[0]} is not part of a quiz attempt record`);
    for (const f of TEXT_COLUMNS) if (!text(row[f])) throw new Error(`QuizAttempt: ${f} is missing or invalid`);
    if (!isAttemptStatus(row.status)) throw new Error('QuizAttempt: the status is not known');
    if (!Number.isInteger(row.question_count) || row.question_count < 1) throw new Error('QuizAttempt: question_count is invalid');
    if (!Number.isInteger(row.pass_mark_pct) || row.pass_mark_pct < 1 || row.pass_mark_pct > 100) throw new Error('QuizAttempt: pass_mark_pct is invalid');
    if (!date(row.started_at)) throw new Error('QuizAttempt: started_at is not a valid date');
    if (row.submitted_at !== null && !date(row.submitted_at)) throw new Error('QuizAttempt: submitted_at is not a valid date');
    for (const f of ['correct_count', 'wrong_count', 'skipped_count'] as const) if (!count(row[f])) throw new Error(`QuizAttempt: ${f} is invalid`);
    if (row.passed !== null && typeof row.passed !== 'boolean') throw new Error('QuizAttempt: passed is invalid');
    QuizAttempt.checkResult(row);
    return Object.assign(new QuizAttempt(), row);
  }

  private static checkResult(row: QuizAttemptRow): void {
    const scored = row.passed !== null || row.correct_count !== null || row.wrong_count !== null || row.skipped_count !== null;
    if (scored && row.status !== 'passed' && row.status !== 'not_passed') throw new Error('QuizAttempt: a result belongs to a scored attempt only');
    if ((row.status === 'passed' || row.status === 'not_passed') && row.submitted_at === null) throw new Error('QuizAttempt: submitted_at is needed for a scored attempt');
  }

  /** True while the attempt is in progress. */
  isInProgress(): boolean {
    return this.status === 'in_progress';
  }

  /** True once the server has scored the attempt (passed or not passed). */
  isScored(): boolean {
    return this.status === 'passed' || this.status === 'not_passed';
  }
}
