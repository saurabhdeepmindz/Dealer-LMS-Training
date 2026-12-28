/**
 * @file    submit-attempt.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-03
 * @tc      TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S02, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: SubmitAttemptService scores an attempt once on the server. In one transaction it locks the customer's own attempt, refuses one that is not in progress, saves the last answers (only for questions of the attempt, options 1 to 3 or none), scores from the stored answers, decides passed or not passed with the pass mark copied at the start, stores the lessons to look at again, asks for the certificate when passed and all stages are done, and writes an audit record. A failure keeps nothing.
 */
import { StatusTransitionPolicy } from '@libs/core';
import { describe, expect, it, vi } from 'vitest';
import { AttemptNotFoundException } from '../errors/attempt-not-found.exception.js';
import { AttemptSubmittedException } from '../errors/attempt-submitted.exception.js';
import { AttemptTransitions } from '../policies/attempt-transitions.policy.js';
import { PassMarkPolicy } from '../policies/pass-mark.policy.js';
import { AssessmentPortStandIns } from '../ports/assessment-ports.fakes.js';
import { InMemoryQuizAnswerRepository } from '../repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/index.js';
import { LessonRevisitBuilder } from './lesson-revisit-builder.service.js';
import { ScoringService } from './scoring.service.js';
import { SubmitAttemptService } from './submit-attempt.service.js';

const NOW = new Date('2027-01-10T10:00:00.000Z');
const attemptRow = (over: Record<string, unknown> = {}) => ({ id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-10T09:00:00.000Z', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never;
const answerRow = (n: number) => ({ id: `w${n}`, tenant_id: 't1', attempt_id: 'a1', question_id: `q-${n}`, question_version: 1, number: n, option_chosen: null, skipped: false, answered_at: null }) as never;

/** A transaction that runs one at a time (the row lock of the database) and puts the repositories back as they were when the work throws. */
const rollingBack = (repos: { rows: unknown[] }[]) => {
  let queue: Promise<unknown> = Promise.resolve();
  return {
    run: <T>(work: () => Promise<T>): Promise<T> => {
      const turn = queue.then(async () => {
        const saved = repos.map((r) => r.rows.map((x) => Object.assign(Object.create(Object.getPrototypeOf(x)), x)));
        try {
          return await work();
        } catch (e) {
          repos.forEach((r, i) => r.rows.splice(0, r.rows.length, ...(saved[i] as unknown[])));
          throw e;
        }
      });
      queue = turn.catch(() => undefined);
      return turn;
    },
  };
};

const make = (opts: { passMark?: number; openStages?: string[] } = {}) => {
  const stand = new AssessmentPortStandIns();
  // every question's right option is 1; the lessons are l-1 for 1-5 and l-2 for 6-10
  stand.questionReader().seed('t1', Array.from({ length: 10 }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: i < 5 ? 'l-1' : 'l-2', vehicleType: 'generic', language: 'en', text: 'T', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 1 as const })));
  stand.stageCompletion().seed('t1', 'u1', opts.openStages ?? []);
  stand.certificateIssuer().seed('t1', 'u1', { certificateId: 'cert-1', serial: 'CERT-1' });
  const attempts = new InMemoryQuizAttemptRepository();
  const answers = new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
  const lessons = new InMemoryQuizAttemptLessonRepository();
  const audit = { record: vi.fn(async () => undefined) };
  let n = 0;
  const service = new SubmitAttemptService({
    attempts,
    answers,
    lessons,
    scoring: new ScoringService(stand.questionReader()),
    passMark: new PassMarkPolicy(),
    revisit: new LessonRevisitBuilder(stand.questionReader()),
    stages: stand.stageCompletion(),
    certificates: stand.certificateIssuer(),
    transaction: rollingBack([attempts as never, answers as never, lessons as never]),
    transitions: new AttemptTransitions(new StatusTransitionPolicy()),
    audit,
    newId: () => `id-${++n}`,
    now: () => NOW,
  });
  return { service, attempts, answers, lessons, audit, stand };
};

const start = async (m: ReturnType<typeof make>, passMark = 70) => {
  await m.attempts.insert('t1', attemptRow({ pass_mark_pct: passMark }));
  await m.answers.insertDrawn('t1', Array.from({ length: 10 }, (_, i) => answerRow(i + 1)));
};
const body = (right: number, wrong = 0, skipped = 0) => ({
  answers: [
    ...Array.from({ length: right }, (_, i) => ({ questionId: `q-${i + 1}`, option: 1 as 1 | 2 | 3 | null })),
    ...Array.from({ length: wrong }, (_, i) => ({ questionId: `q-${right + i + 1}`, option: 2 as 1 | 2 | 3 | null })),
    ...Array.from({ length: skipped }, (_, i) => ({ questionId: `q-${right + wrong + i + 1}`, option: null as 1 | 2 | 3 | null })),
  ],
});

describe('SubmitAttemptService.submit', () => {
  it('J01 and J05: scores the stored answers equal to the key, stores the result and gives it back', async () => {
    const m = make();
    await start(m);
    const out = await m.service.submit('t1', 'u1', 'a1', body(8, 2));
    expect(out).toMatchObject({ attemptId: 'a1', status: 'passed', correct: 8, wrong: 2, skipped: 0, total: 10, passMarkPct: 70, passed: true });
    const stored = await m.attempts.findOwned('t1', 'u1', 'a1');
    expect([stored?.status, stored?.correct_count, stored?.wrong_count, stored?.passed]).toEqual(['passed', 8, 2, true]);
  });

  it('J02: skipped questions are not correct and are counted as skipped (wrong for the pass)', async () => {
    const m = make();
    await start(m);
    const out = await m.service.submit('t1', 'u1', 'a1', body(6, 0, 4));
    expect(out).toMatchObject({ correct: 6, skipped: 4, passed: false, status: 'not_passed' });
  });

  it('J02: an empty body scores what was saved before, and unanswered questions are skipped', async () => {
    const m = make();
    await start(m);
    await m.answers.upsert('t1', 'a1', 'q-1', 1, NOW.toISOString());
    const out = await m.service.submit('t1', 'u1', 'a1', { answers: [] });
    expect(out).toMatchObject({ correct: 1, wrong: 0, skipped: 9, status: 'not_passed' });
  });

  it('J03 and J06: the pass mark copied at the start decides, at the mark exactly passes and below fails', async () => {
    const at = make();
    await start(at, 70);
    expect((await at.service.submit('t1', 'u1', 'a1', body(7, 3))).passed).toBe(true);
    const below = make();
    await start(below, 70);
    expect((await below.service.submit('t1', 'u1', 'a1', body(6, 4))).passed).toBe(false);
    const strict = make();
    await start(strict, 90);
    expect((await strict.service.submit('t1', 'u1', 'a1', body(8, 2))).passed).toBe(false);
  });

  it('stores the lessons to look at again with counts, and none when all are right', async () => {
    const m = make();
    await start(m);
    const out = await m.service.submit('t1', 'u1', 'a1', body(3, 4, 3));
    expect(out.lessons).toEqual([{ lessonId: 'l-1', questionCount: 2 }, { lessonId: 'l-2', questionCount: 5 }]);
    expect((await m.lessons.listForAttempt('t1', 'a1')).map((l) => [l.lesson_id, l.question_count])).toEqual([['l-1', 2], ['l-2', 5]]);
    const clean = make();
    await start(clean);
    expect((await clean.service.submit('t1', 'u1', 'a1', body(10))).lessons).toEqual([]);
  });

  it('J07: a pass with all stages done issues the certificate in the same call; a pass with a stage open does not; a fail does not', async () => {
    const all = make();
    await start(all);
    expect((await all.service.submit('t1', 'u1', 'a1', body(9, 1))).certificate).toEqual({ certificateId: 'cert-1', serial: 'CERT-1' });
    const open = make({ openStages: ['s-2'] });
    await start(open);
    expect((await open.service.submit('t1', 'u1', 'a1', body(9, 1))).certificate).toBeNull();
    expect(open.stand.certificateIssuer().calls).toHaveLength(0);
    const failed = make();
    await start(failed);
    expect((await failed.service.submit('t1', 'u1', 'a1', body(2, 8))).certificate).toBeNull();
    expect(failed.stand.certificateIssuer().calls).toHaveLength(0);
  });

  it('J08: the result is kept on the attempt row of the customer for the reports', async () => {
    const m = make();
    await start(m);
    await m.service.submit('t1', 'u1', 'a1', body(5, 5));
    const stored = await m.attempts.findOwned('t1', 'u1', 'a1');
    expect(stored).toMatchObject({ customer_id: 'u1', tenant_id: 't1', correct_count: 5, wrong_count: 5, skipped_count: 0, passed: false, submitted_at: NOW.toISOString() });
  });

  it('S03: an attempt already submitted is refused with AttemptSubmittedException and the stored result is unchanged', async () => {
    const m = make();
    await start(m);
    await m.service.submit('t1', 'u1', 'a1', body(8, 2));
    await expect(m.service.submit('t1', 'u1', 'a1', body(0, 10))).rejects.toBeInstanceOf(AttemptSubmittedException);
    expect((await m.attempts.findOwned('t1', 'u1', 'a1'))?.correct_count).toBe(8);
  });

  it('refuses a closed attempt with a conflict and changes nothing', async () => {
    const m = make();
    await m.attempts.insert('t1', attemptRow({ status: 'closed' }));
    await expect(m.service.submit('t1', 'u1', 'a1', body(1))).rejects.toMatchObject({ status: 409 });
  });

  it('S02: two submits at the same moment give one scoring, one certificate call and one audit record', async () => {
    const m = make();
    await start(m);
    const results = await Promise.allSettled([m.service.submit('t1', 'u1', 'a1', body(9, 1)), m.service.submit('t1', 'u1', 'a1', body(9, 1))]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect(results.filter((r) => r.status === 'rejected')).toHaveLength(1);
    expect(m.stand.certificateIssuer().calls).toHaveLength(1);
    expect(m.audit.record).toHaveBeenCalledTimes(1);
  });

  it('S05: an attempt of another customer, another tenant or an unknown id gives the same AttemptNotFoundException and changes nothing', async () => {
    const m = make();
    await start(m);
    await expect(m.service.submit('t1', 'u2', 'a1', body(10))).rejects.toBeInstanceOf(AttemptNotFoundException);
    await expect(m.service.submit('t2', 'u1', 'a1', body(10))).rejects.toBeInstanceOf(AttemptNotFoundException);
    await expect(m.service.submit('t1', 'u1', 'nope', body(10))).rejects.toBeInstanceOf(AttemptNotFoundException);
    expect((await m.attempts.findOwned('t1', 'u1', 'a1'))?.status).toBe('in_progress');
  });

  it('S04: a question that is not in the attempt, an option outside 1 to 3 or a question twice is refused and nothing is scored', async () => {
    const m = make();
    await start(m);
    const bad = [
      { answers: [{ questionId: 'q-99', option: 1 as 1 | 2 | 3 | null }] },
      { answers: [{ questionId: 'q-1', option: 4 as unknown as 1 }] },
      { answers: [{ questionId: 'q-1', option: 1 as 1 | 2 | 3 | null }, { questionId: 'q-1', option: 2 as 1 | 2 | 3 | null }] },
    ];
    for (const b of bad) await expect(m.service.submit('t1', 'u1', 'a1', b)).rejects.toMatchObject({ status: 422, code: 'VALIDATION_FAILED' });
    expect((await m.attempts.findOwned('t1', 'u1', 'a1'))?.status).toBe('in_progress');
    expect(m.audit.record).not.toHaveBeenCalled();
  });

  it('J04 and S06: when a step fails nothing is kept, the answers stay saved and the attempt stays in progress, and a new submit works', async () => {
    const m = make();
    await start(m);
    m.audit.record.mockRejectedValueOnce(new Error('audit down'));
    await expect(m.service.submit('t1', 'u1', 'a1', body(9, 1))).rejects.toThrow('audit down');
    const stored = await m.attempts.findOwned('t1', 'u1', 'a1');
    expect([stored?.status, stored?.correct_count, stored?.passed]).toEqual(['in_progress', null, null]);
    expect(await m.lessons.listForAttempt('t1', 'a1')).toEqual([]);
    expect((await m.answers.listForAttempt('t1', 'a1')).every((a) => a.option_chosen === null)).toBe(true);
    expect((await m.service.submit('t1', 'u1', 'a1', body(9, 1))).passed).toBe(true);
  });

  it('S06: a failure of the bank while scoring keeps nothing', async () => {
    const m = make();
    await start(m);
    m.stand.questionReader().failNext(new Error('bank down'));
    await expect(m.service.submit('t1', 'u1', 'a1', body(9, 1))).rejects.toThrow('bank down');
    expect((await m.attempts.findOwned('t1', 'u1', 'a1'))?.status).toBe('in_progress');
  });

  it('S07: one audit record with who, what and the result', async () => {
    const m = make();
    await start(m);
    await m.service.submit('t1', 'u1', 'a1', body(9, 1));
    expect(m.audit.record).toHaveBeenCalledTimes(1);
    expect(m.audit.record).toHaveBeenCalledWith({ kind: 'action', what: 'assessment.attempt.submit', result: 'applied', actorId: 'u1', tenantId: 't1' });
  });

  it('gives the result without any key or question text', async () => {
    const m = make();
    await start(m);
    const text = JSON.stringify(await m.service.submit('t1', 'u1', 'a1', body(9, 1)));
    expect(text).not.toMatch(/rightOption|questionId|options/);
  });

  it('refuses a missing tenant, customer or attempt id', async () => {
    const m = make();
    await expect(m.service.submit('', 'u1', 'a1', body(1))).rejects.toThrow('a tenant is needed');
    await expect(m.service.submit('t1', '', 'a1', body(1))).rejects.toThrow('a customer is needed');
    await expect(m.service.submit('t1', 'u1', ' ', body(1))).rejects.toThrow('an attempt is needed');
  });
});
