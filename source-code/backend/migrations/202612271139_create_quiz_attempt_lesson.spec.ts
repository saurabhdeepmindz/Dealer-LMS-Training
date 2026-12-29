/**
 * @file    202612271139_create_quiz_attempt_lesson.spec.ts
 * @module  Migrations
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-03
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the migration of the table quiz_attempt_lesson makes it with the columns of the LLD (section 5), the tenant column, its checks and unique keys, and the tenant row-level policy (TC-CUS06-007-S02: a row belongs to one tenant and the database itself keeps other tenants out); down undoes it in the reverse order.
 */
import { describe, expect, it } from 'vitest';
import { CreateQuizAttemptLessonMigration, down, up } from './202612271139_create_quiz_attempt_lesson.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateQuizAttemptLessonMigration', () => {
  it('creates the table with the columns of the LLD and nothing personal', async () => {
    const { ran, runner } = recorder();
    await new CreateQuizAttemptLessonMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE quiz_attempt_lesson')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'attempt_id ', 'lesson_id ', 'question_count ']) expect(create).toContain(col);
    expect(create).not.toMatch(/mobile|phone|email|correct_option|answer_key|right_option/i);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('keeps the checks and the unique keys of the rules', async () => {
    const { ran, runner } = recorder();
    await new CreateQuizAttemptLessonMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CHECK \(question_count >= 1\)/);
    expect(all).toMatch(/CREATE UNIQUE INDEX quiz_attempt_lesson_one_per_lesson ON quiz_attempt_lesson \(tenant_id, attempt_id, lesson_id\)/);
  });

  it('TC-CUS06-007-S02 adds the tenant row-level policy after the table exists', async () => {
    const { ran, runner } = recorder();
    await new CreateQuizAttemptLessonMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "quiz_attempt_lesson_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('down undoes up in the reverse order: the policy first, then the table; and only this table', async () => {
    const { ran, runner } = recorder();
    await new CreateQuizAttemptLessonMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.at(-1)).toBe('DROP TABLE IF EXISTS quiz_attempt_lesson');
    expect(ran.join('\n')).not.toMatch(/quiz_(?!attempt_lesson)[a-z_]+/);
  });

  it('exports up and down for the migration runner', async () => {
    const a = recorder();
    await up(a.runner);
    const b = recorder();
    await down(b.runner);
    expect([a.ran.length > 0, b.ran.at(-1)]).toEqual([true, 'DROP TABLE IF EXISTS quiz_attempt_lesson']);
  });
});
