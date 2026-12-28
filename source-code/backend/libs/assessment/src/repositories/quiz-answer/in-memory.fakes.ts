/**
 * @file    in-memory.fakes.ts
 * @module  Assessment
 * @description In-memory stand-in for the quiz answer table (tests and the first run). The same rules as the table: one row for each question of an attempt. The owner of an attempt comes from a function (the in-memory attempt repository gives it), as the table gets it from a join.
 * @status  built
 * @since   2026-12-28
 */
import { QUIZ_ANSWER_COLUMNS, QuizAnswer } from '../../models/quiz-answer.model.js';
import type { QuizAnswerRow } from '../../models/quiz-answer.model.js';
import { QuizAnswerRepository, assertOption, assertTenant } from './contract.js';

const copy = (a: QuizAnswer): QuizAnswer => QuizAnswer.from(Object.fromEntries(QUIZ_ANSWER_COLUMNS.map((k) => [k, (a as unknown as Record<string, unknown>)[k]])) as unknown as QuizAnswerRow);

export class InMemoryQuizAnswerRepository extends QuizAnswerRepository {
  private rows: QuizAnswer[] = [];

  constructor(private readonly customerOf: (tenantId: string, attemptId: string) => string | undefined = () => undefined) {
    super();
  }

  override async insertDrawn(tenantId: string, rows: readonly QuizAnswerRow[]): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAnswer: a row for another tenant is refused');
    const made = rows.map((r) => QuizAnswer.from(r));
    for (const m of made) {
      const twice = this.rows.some((r) => r.tenant_id === tenantId && r.attempt_id === m.attempt_id && r.question_id === m.question_id) || made.filter((x) => x.attempt_id === m.attempt_id && x.question_id === m.question_id).length > 1;
      if (twice) throw new Error('QuizAnswer: this question is already in the attempt (a question twice in one attempt is refused)');
    }
    this.rows.push(...made);
    return made.map(copy);
  }

  override async upsert(tenantId: string, attemptId: string, questionId: string, option: 1 | 2 | 3 | null, answeredAt: string): Promise<number> {
    assertTenant(tenantId);
    assertOption(option);
    const r = this.rows.find((x) => x.tenant_id === tenantId && x.attempt_id === attemptId && x.question_id === questionId);
    if (!r) return 0;
    r.option_chosen = option;
    r.skipped = option === null;
    r.answered_at = answeredAt;
    return 1;
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    return this.rows.filter((r) => r.tenant_id === tenantId && r.attempt_id === attemptId).sort((a, b) => a.number - b.number).map(copy);
  }

  override async seenQuestionIds(tenantId: string, customerId: string): Promise<string[]> {
    assertTenant(tenantId);
    const ids = this.rows.filter((r) => r.tenant_id === tenantId && this.customerOf(tenantId, r.attempt_id) === customerId).map((r) => r.question_id);
    return [...new Set(ids)];
  }

  override async clearForAttempt(tenantId: string, attemptId: string): Promise<number> {
    assertTenant(tenantId);
    const before = this.rows.length;
    this.rows = this.rows.filter((r) => !(r.tenant_id === tenantId && r.attempt_id === attemptId));
    return before - this.rows.length;
  }
}
