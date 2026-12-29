/**
 * @file    database.ts
 * @module  Assessment
 * @description The quiz answer table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { QuizAnswer } from '../../models/quiz-answer.model.js';
import type { QuizAnswerRow } from '../../models/quiz-answer.model.js';
import { QuizAnswerRepository, assertOption, assertTenant } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'attempt_id', 'question_id', 'question_version', 'number', 'option_chosen', 'skipped', 'answered_at'];
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toAnswer = (row: object): QuizAnswer => {
  const r = columnsOf(row);
  return QuizAnswer.from({ ...r, answered_at: iso(r.answered_at) } as unknown as QuizAnswerRow);
};

export class DatabaseQuizAnswerRepository extends QuizAnswerRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async insertDrawn(tenantId: string, rows: readonly QuizAnswerRow[]): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAnswer: a row for another tenant is refused');
    const checked = rows.map((r) => QuizAnswer.from(r));
    return this.db.run(async (trx) => {
      const made: QuizAnswer[] = [];
      for (const m of checked) {
        const row = { id: m.id, tenant_id: tenantId, attempt_id: m.attempt_id, question_id: m.question_id, question_version: m.question_version, number: m.number, option_chosen: m.option_chosen, skipped: m.skipped, answered_at: m.answered_at };
        made.push(toAnswer(await QuizAnswer.query(trx).insert(row as never).returning(COLUMNS)));
      }
      return made;
    });
  }

  override async upsert(tenantId: string, attemptId: string, questionId: string, option: 1 | 2 | 3 | null, answeredAt: string): Promise<number> {
    assertTenant(tenantId);
    assertOption(option);
    return this.db.run(async (trx) =>
      QuizAnswer.query(trx)
        .patch({ option_chosen: option, skipped: option === null, answered_at: answeredAt } as never)
        .where('tenant_id', tenantId).where('attempt_id', attemptId).where('question_id', questionId),
    );
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => (await QuizAnswer.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('attempt_id', attemptId).orderBy('number')).map(toAnswer));
  }

  override async seenQuestionIds(tenantId: string, customerId: string): Promise<string[]> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => {
      const rows = await QuizAnswer.query(trx)
        .alias('w')
        .distinct('w.question_id')
        .join('quiz_attempt as t', (join) => {
          join.on('t.tenant_id', 'w.tenant_id').andOn('t.id', 'w.attempt_id');
        })
        .where('t.tenant_id', tenantId)
        .where('t.customer_id', customerId);
      return rows.map((r) => String((r as unknown as { question_id: string }).question_id));
    });
  }

  override async clearForAttempt(tenantId: string, attemptId: string): Promise<number> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => QuizAnswer.query(trx).delete().where('tenant_id', tenantId).where('attempt_id', attemptId));
  }
}
