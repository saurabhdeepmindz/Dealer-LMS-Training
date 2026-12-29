/**
 * @file    quiz-draw.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-002
 * @subtask ST-CUS06-002-BE-02
 * @tc      TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04, TC-CUS06-007-J01, TC-CUS06-007-J02, TC-CUS06-007-J03, TC-CUS06-007-J04, TC-CUS06-007-J05, TC-CUS06-007-J06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuizDrawService starts an attempt. It reads the tenant's settings, refuses when the tries are used or the bank is short, draws questions with unseen ones first, closes an unsubmitted attempt, clears its answers, stores the new attempt with the pass mark and question count copied at that moment, stores the drawn question versions, writes an audit record, and returns the questions to show (never a key).
 */
import { StatusTransitionPolicy } from '@libs/core';
import { describe, expect, it, vi } from 'vitest';
import { AssessmentConfig } from '../../../../config/assessment.js';
import { NotEnoughQuestionsException } from '../errors/not-enough-questions.exception.js';
import { TriesUsedException } from '../errors/tries-used.exception.js';
import { AttemptTransitions } from '../policies/attempt-transitions.policy.js';
import { RetryPolicy } from '../policies/retry.policy.js';
import { AssessmentPortStandIns, InMemoryAssessmentSettingsSource } from '../ports/assessment-ports.fakes.js';
import { InMemoryQuizAnswerRepository } from '../repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../repositories/quiz-attempt/index.js';
import { AssessmentSettingsReader } from './assessment-settings-reader.service.js';
import { QuestionPicker } from './question-picker.service.js';
import { QuizDrawService } from './quiz-draw.service.js';

const NOW = new Date('2027-01-10T10:00:00.000Z');
const seed = (n: number, over: Record<string, unknown> = {}) => Array.from({ length: n }, (_, i) => ({ questionId: `q-${i + 1}`, version: 2, lessonId: `l-${(i % 3) + 1}`, vehicleType: 'generic', language: 'en', text: `Text ${i + 1}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 3 as const, ...over }));
const done = (id: string, over: Record<string, unknown> = {}) => ({ id, tenant_id: 't1', customer_id: 'u1', status: 'not_passed', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-02T10:00:00.000Z', submitted_at: '2027-01-02T10:10:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false, ...over }) as never;

const make = (settings: Record<string, unknown> = {}, bank = seed(30)) => {
  const source = new InMemoryAssessmentSettingsSource();
  source.seed('t1', settings);
  const stand = new AssessmentPortStandIns();
  stand.questionReader().seed('t1', bank);
  const attempts = new InMemoryQuizAttemptRepository();
  const answers = new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
  const audit = { record: vi.fn(async () => undefined) };
  let n = 0;
  const service = new QuizDrawService({
    dealers: { dealerOf: async () => undefined },
    settings: new AssessmentSettingsReader(source, new AssessmentConfig({}).defaults()),
    retry: new RetryPolicy(),
    questions: stand.questionReader(),
    picker: new QuestionPicker({ bytes: (len) => Buffer.from(Array.from({ length: len }, () => (n++ * 53 + 7) % 256)) }),
    attempts,
    answers,
    transaction: { run: (work) => work() },
    transitions: new AttemptTransitions(new StatusTransitionPolicy()),
    audit,
    newId: () => `id-${++n}`,
    now: () => NOW,
  });
  return { service, attempts, answers, audit, stand };
};

describe('QuizDrawService.start', () => {
  it('J01: starts a new attempt and returns the questions, the first with number 1', async () => {
    const { service, attempts } = make();
    const out = await service.start('t1', 'u1', 'en');
    expect(out.questions).toHaveLength(10);
    expect(out.questions[0]?.number).toBe(1);
    const stored = await attempts.findOwned('t1', 'u1', out.attemptId);
    expect(stored?.status).toBe('in_progress');
    expect(stored?.language).toBe('en');
  });

  it('J02: start again closes the old unsubmitted attempt, clears its answers and opens a new one with no answers', async () => {
    const { service, attempts, answers } = make();
    const first = await service.start('t1', 'u1', 'en');
    await answers.upsert('t1', first.attemptId, first.questions[0]!.questionId, 2, NOW.toISOString());
    const second = await service.start('t1', 'u1', 'en');
    expect(second.attemptId).not.toBe(first.attemptId);
    expect((await attempts.findOwned('t1', 'u1', first.attemptId))?.status).toBe('closed');
    expect(await answers.listForAttempt('t1', first.attemptId)).toEqual([]);
    expect((await answers.listForAttempt('t1', second.attemptId)).every((a) => a.option_chosen === null && !a.skipped)).toBe(true);
  });

  it('J03: no question twice, and only published questions of the vehicle types switched on', async () => {
    const bank = [...seed(12), ...seed(5, { vehicleType: 'heavy', questionId: 'h' })].map((q, i) => ({ ...q, questionId: i < 12 ? q.questionId : `h-${i}` }));
    const { service } = make({ questionCount: 10, vehicleTypes: ['generic'] }, bank);
    const out = await service.start('t1', 'u1', 'en');
    const ids = out.questions.map((q) => q.questionId);
    expect(new Set(ids).size).toBe(10);
    expect(ids.some((id) => id.startsWith('h-'))).toBe(false);
  });

  it('J04: refuses with NotEnoughQuestionsException when the bank is short, and creates no attempt', async () => {
    const { service, attempts } = make({ questionCount: 10 }, seed(6));
    await expect(service.start('t1', 'u1', 'en')).rejects.toBeInstanceOf(NotEnoughQuestionsException);
    expect(await attempts.latestByCustomer('t1', 'u1')).toBeUndefined();
  });

  it('J05: after a result with tries left, a new attempt is drawn', async () => {
    const { service, attempts } = make({ triesLimit: 3 });
    await attempts.insert('t1', done('a0'));
    const out = await service.start('t1', 'u1', 'en');
    expect(out.attemptId).not.toBe('a0');
    expect((await attempts.findOwned('t1', 'u1', 'a0'))?.status).toBe('not_passed');
  });

  it('S04: a limit of tries reached refuses with TriesUsedException and creates no attempt, even on a direct call', async () => {
    const { service, attempts, audit } = make({ triesLimit: 1 });
    await attempts.insert('t1', done('a0'));
    await expect(service.start('t1', 'u1', 'en')).rejects.toBeInstanceOf(TriesUsedException);
    expect((await attempts.latestByCustomer('t1', 'u1'))?.id).toBe('a0');
    expect(audit.record).not.toHaveBeenCalled();
  });

  it('S01: the one-attempt-in-progress rule holds: a second start replaces, never doubles', async () => {
    const { service, attempts } = make();
    await Promise.all([service.start('t1', 'u1', 'en').catch(() => undefined), service.start('t1', 'u1', 'en').catch(() => undefined)]);
    const latest = await attempts.latestByCustomer('t1', 'u1');
    expect(latest?.status).toBe('in_progress');
    expect(await attempts.countUsed('t1', 'u1')).toBe(0);
  });

  it('007-J01 and J02: the question count and the pass mark come from the tenant settings', async () => {
    const { service, attempts } = make({ questionCount: 5, passMarkPct: 60 });
    const out = await service.start('t1', 'u1', 'en');
    expect(out.questions).toHaveLength(5);
    const stored = await attempts.findOwned('t1', 'u1', out.attemptId);
    expect(stored?.question_count).toBe(5);
    expect(stored?.pass_mark_pct).toBe(60);
  });

  it('007-J03: the attempt keeps the question versions taken, so a later change of the bank does not touch it', async () => {
    const { service, answers, stand } = make();
    const out = await service.start('t1', 'u1', 'en');
    stand.questionReader().seed('t1', seed(30, { version: 9 }));
    const rows = await answers.listForAttempt('t1', out.attemptId);
    expect(rows.every((r) => r.question_version === 2)).toBe(true);
    expect(rows.map((r) => r.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('007-J06: with no setting stored the defaults apply (10 questions, 70 percent, no limit)', async () => {
    const { service, attempts } = make({});
    const out = await service.start('t1', 'u1', 'en');
    const stored = await attempts.findOwned('t1', 'u1', out.attemptId);
    expect([out.questions.length, stored?.pass_mark_pct]).toEqual([10, 70]);
  });

  it('writes one audit record with who, what and the result, and no key reaches the answer', async () => {
    const { service, audit } = make();
    const out = await service.start('t1', 'u1', 'en');
    expect(audit.record).toHaveBeenCalledTimes(1);
    expect(audit.record).toHaveBeenCalledWith({ kind: 'action', what: 'assessment.attempt.start', result: 'applied', actorId: 'u1', tenantId: 't1' });
    expect(JSON.stringify(out)).not.toContain('rightOption');
  });

  it('passes a failure of the audit write on, so the caller sees the failure', async () => {
    const { service, audit } = make();
    audit.record.mockRejectedValueOnce(new Error('audit down'));
    await expect(service.start('t1', 'u1', 'en')).rejects.toThrow('audit down');
  });

  it('refuses a missing tenant, customer or language', async () => {
    const { service } = make();
    await expect(service.start('', 'u1', 'en')).rejects.toThrow('a tenant is needed');
    await expect(service.start('t1', '', 'en')).rejects.toThrow('a customer is needed');
    await expect(service.start('t1', 'u1', '')).rejects.toThrow('a language is needed');
  });
});
