/**
 * @file    attempt-summary.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-001
 * @subtask ST-CUS06-001-BE-03
 * @tc      TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05, TC-CUS06-007-J07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptSummaryService gives the quiz introduction: the number of questions and the pass mark from the tenant's settings, the status (not started, in progress with the answered and skipped counts, or passed) and the tries left. It refuses with NotEnoughQuestionsException (and a security event) when the bank cannot fill the number set. It returns counts and status only, never a question or a key.
 */
import { describe, expect, it, vi } from 'vitest';
import { AssessmentConfig } from '../../../../config/assessment.js';
import { NotEnoughQuestionsException } from '../errors/not-enough-questions.exception.js';
import { RetryPolicy } from '../policies/retry.policy.js';
import { AssessmentPortStandIns, InMemoryAssessmentSettingsSource } from '../ports/assessment-ports.fakes.js';
import { InMemoryQuizAnswerRepository } from '../repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../repositories/quiz-attempt/index.js';
import { AttemptSummaryService } from './attempt-summary.service.js';
import { AssessmentSettingsReader } from './assessment-settings-reader.service.js';

const NOW = new Date('2027-01-10T10:00:00.000Z');
const attempt = (over: Record<string, unknown> = {}) => ({ id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-09T10:00:00.000Z', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never;
const drawn = (n: number, over: Record<string, unknown> = {}) => ({ id: `w${n}`, tenant_id: 't1', attempt_id: 'a1', question_id: `q-${n}`, question_version: 1, number: n, option_chosen: null, skipped: false, answered_at: null, ...over }) as never;

const make = (settings: Record<string, unknown> = {}, bank = 12) => {
  const source = new InMemoryAssessmentSettingsSource();
  source.seed('t1', settings);
  const stand = new AssessmentPortStandIns();
  stand.questionReader().seed('t1', Array.from({ length: bank }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: 'l-1', vehicleType: 'generic', language: 'en', text: 'T', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const })));
  const attempts = new InMemoryQuizAttemptRepository();
  const answers = new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
  const events = { emit: vi.fn() };
  const service = new AttemptSummaryService({ settings: new AssessmentSettingsReader(source, new AssessmentConfig({}).defaults()), questions: stand.questionReader(), attempts, answers, retry: new RetryPolicy(), events, now: () => NOW });
  return { service, attempts, answers, events };
};

describe('AttemptSummaryService.summarise', () => {
  it('J01: a customer with no attempt gets the settings counts, three options and not started', async () => {
    const { service } = make({ questionCount: 10, passMarkPct: 70 });
    expect(await service.summarise('t1', 'u1')).toMatchObject({ status: 'NOT_STARTED', questionCount: 10, passMarkPct: 70, optionsPerQuestion: 3, answered: 0, skipped: 0, attemptId: null, canStart: true, unlimited: true, triesLeft: null });
  });

  it('J02: the counts follow the tenant setting, not a fixed number', async () => {
    const { service } = make({ questionCount: 5, passMarkPct: 60 });
    expect(await service.summarise('t1', 'u1')).toMatchObject({ questionCount: 5, passMarkPct: 60 });
  });

  it('J03: an unsubmitted attempt is in progress with the answered and skipped counts', async () => {
    const { service, attempts, answers } = make();
    await attempts.insert('t1', attempt());
    await answers.insertDrawn('t1', [drawn(1), drawn(2), drawn(3), drawn(4)]);
    await answers.upsert('t1', 'a1', 'q-1', 2, NOW.toISOString());
    await answers.upsert('t1', 'a1', 'q-2', 1, NOW.toISOString());
    await answers.upsert('t1', 'a1', 'q-3', null, NOW.toISOString());
    expect(await service.summarise('t1', 'u1')).toMatchObject({ status: 'IN_PROGRESS', answered: 2, skipped: 1, attemptId: 'a1' });
  });

  it('keeps an old unsubmitted attempt out of the summary once the keeping time has passed', async () => {
    const { service, attempts } = make({ keepUnsubmittedDays: 7 });
    await attempts.insert('t1', attempt({ started_at: '2027-01-01T09:00:00.000Z' }));
    expect(await service.summarise('t1', 'u1')).toMatchObject({ status: 'NOT_STARTED', attemptId: null });
  });

  it('says passed when any attempt passed, even if a later one is in progress', async () => {
    const { service, attempts } = make();
    await attempts.insert('t1', attempt({ id: 'a0', status: 'passed', started_at: '2027-01-01T10:00:00.000Z', submitted_at: '2027-01-01T10:10:00.000Z', correct_count: 8, wrong_count: 2, skipped_count: 0, passed: true }));
    await attempts.insert('t1', attempt({ id: 'a1' }));
    expect(await service.summarise('t1', 'u1')).toMatchObject({ status: 'PASSED' });
  });

  it('J05 and 007-J07: a limit of tries reached says no tries are left and start is not offered', async () => {
    const { service, attempts } = make({ triesLimit: 2 });
    for (const [i, id] of ['a0', 'a1'].entries()) {
      await attempts.insert('t1', attempt({ id, status: 'not_passed', started_at: `2027-01-0${i + 1}T10:00:00.000Z`, submitted_at: `2027-01-0${i + 1}T10:10:00.000Z`, correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false }));
    }
    expect(await service.summarise('t1', 'u1')).toMatchObject({ triesLimit: 2, triesLeft: 0, unlimited: false, canStart: false });
  });

  it('counts tries left from the attempts used', async () => {
    const { service, attempts } = make({ triesLimit: 3 });
    await attempts.insert('t1', attempt({ id: 'a0', status: 'not_passed', submitted_at: '2027-01-02T10:10:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false, started_at: '2027-01-02T10:00:00.000Z' }));
    expect(await service.summarise('t1', 'u1')).toMatchObject({ triesLeft: 2, canStart: true });
  });

  it('refuses with NotEnoughQuestionsException and writes a security event when the bank is short', async () => {
    const { service, events } = make({ questionCount: 10 }, 4);
    await expect(service.summarise('t1', 'u1')).rejects.toBeInstanceOf(NotEnoughQuestionsException);
    expect(events.emit).toHaveBeenCalledWith('assessment.not_enough_questions', { tenant: 't1', route: 'assessment.summary' });
  });

  it('holds counts and status only: no question, option or key', async () => {
    const { service } = make();
    const text = JSON.stringify(await service.summarise('t1', 'u1'));
    expect(text).not.toMatch(/rightOption|questionId|options"/);
  });

  it('refuses a missing tenant or customer', async () => {
    const { service } = make();
    await expect(service.summarise('', 'u1')).rejects.toThrow('a tenant is needed');
    await expect(service.summarise('t1', ' ')).rejects.toThrow('a customer is needed');
  });
});
