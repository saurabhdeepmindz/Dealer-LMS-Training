/**
 * @file    result.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-006
 * @subtask ST-CUS06-006-BE-03
 * @tc      TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ResultService reads the stored result of the customer's own submitted attempt: counts, the pass mark used, the passed flag, the lessons to look at again (id, title and count) and the certificate when one was issued. It reads only what was stored, gives one 404 for another customer's or an unknown attempt, and never holds a key or free text of its own.
 */
import { describe, expect, it } from 'vitest';
import { AttemptNotFoundException } from '../errors/attempt-not-found.exception.js';
import { AssessmentPortStandIns } from '../ports/assessment-ports.fakes.js';
import { InMemoryQuizAttemptRepository } from '../repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/index.js';
import { ResultService } from './result.service.js';

const scored = (over: Record<string, unknown> = {}) => ({ id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'passed', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-10T09:00:00.000Z', submitted_at: '2027-01-10T09:20:00.000Z', correct_count: 8, wrong_count: 1, skipped_count: 1, passed: true, ...over }) as never;

const make = async (over: Record<string, unknown> = {}) => {
  const stand = new AssessmentPortStandIns();
  stand.lessonTitles().seed('t1', 'en', [{ lessonId: 'l-1', title: 'Brakes' }, { lessonId: 'l-2', title: 'Tyres' }]);
  stand.certificateIssuer().seed('t1', 'u1', { certificateId: 'cert-1', serial: 'CERT-1' });
  const attempts = new InMemoryQuizAttemptRepository();
  const lessons = new InMemoryQuizAttemptLessonRepository();
  await attempts.insert('t1', scored(over));
  await lessons.insertMany('t1', [{ id: 'x1', tenant_id: 't1', attempt_id: 'a1', lesson_id: 'l-2', question_count: 2 }, { id: 'x2', tenant_id: 't1', attempt_id: 'a1', lesson_id: 'l-1', question_count: 1 }] as never);
  return { service: new ResultService({ attempts, lessons, titles: stand.lessonTitles(), certificates: stand.certificateIssuer() }), attempts, stand };
};

describe('ResultService.read', () => {
  it('J01 to J03: gives the number correct out of the total, the pass mark used and the breakdown', async () => {
    const { service } = await make();
    expect(await service.read('t1', 'u1', 'a1')).toMatchObject({ attemptId: 'a1', correct: 8, total: 10, passMarkPct: 70, wrong: 1, skipped: 1 });
  });

  it('J04, J05 and J06: below the pass mark the passed flag is false and the pass mark needed is given', async () => {
    const { service } = await make({ status: 'not_passed', correct_count: 4, wrong_count: 5, skipped_count: 1, passed: false });
    expect(await service.read('t1', 'u1', 'a1')).toMatchObject({ passed: false, status: 'not_passed', correct: 4, total: 10, passMarkPct: 70, certificate: null });
  });

  it('J08: at or above the pass mark the passed flag is true', async () => {
    const { service } = await make({ correct_count: 7, wrong_count: 3, skipped_count: 0 });
    expect((await service.read('t1', 'u1', 'a1')).passed).toBe(true);
  });

  it('J07 and S05: the lessons to look at again hold the lesson id, the title and the count, in lesson order', async () => {
    const { service } = await make();
    const out = await service.read('t1', 'u1', 'a1');
    expect(out.lessons).toEqual([{ lessonId: 'l-1', title: 'Brakes', questionCount: 1 }, { lessonId: 'l-2', title: 'Tyres', questionCount: 2 }]);
  });

  it('gives a lesson with no title a null title instead of dropping it', async () => {
    const { service, stand } = await make();
    stand.lessonTitles().seed('t1', 'en', [{ lessonId: 'l-1', title: 'Brakes' }]);
    expect((await service.read('t1', 'u1', 'a1')).lessons[1]).toEqual({ lessonId: 'l-2', title: null, questionCount: 2 });
  });

  it('gives the certificate id and serial when one was issued to a passed attempt', async () => {
    const { service } = await make();
    expect((await service.read('t1', 'u1', 'a1')).certificate).toEqual({ certificateId: 'cert-1', serial: 'CERT-1' });
  });

  it('J09 and S02: holds numbers, flags, ids and lesson titles only; no key, no question text, no wording of its own', async () => {
    const { service } = await make();
    const out = await service.read('t1', 'u1', 'a1');
    expect(Object.keys(out).sort()).toEqual(['attemptId', 'certificate', 'correct', 'lessons', 'passMarkPct', 'passed', 'skipped', 'status', 'total', 'wrong']);
    expect(JSON.stringify(out)).not.toMatch(/rightOption|questionId|message|licen/i);
  });

  it('S01 and S04: another customer, another tenant, an unknown id and an attempt not yet submitted all give the same 404', async () => {
    const { service, attempts } = await make();
    await attempts.insert('t1', scored({ id: 'a2', customer_id: 'u3', status: 'in_progress', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null }));
    await expect(service.read('t1', 'u2', 'a1')).rejects.toBeInstanceOf(AttemptNotFoundException);
    await expect(service.read('t2', 'u1', 'a1')).rejects.toBeInstanceOf(AttemptNotFoundException);
    await expect(service.read('t1', 'u1', 'nope')).rejects.toBeInstanceOf(AttemptNotFoundException);
    await expect(service.read('t1', 'u3', 'a2')).rejects.toBeInstanceOf(AttemptNotFoundException);
  });

  it('refuses a missing tenant, customer or attempt id', async () => {
    const { service } = await make();
    await expect(service.read('', 'u1', 'a1')).rejects.toThrow('a tenant is needed');
    await expect(service.read('t1', '', 'a1')).rejects.toThrow('a customer is needed');
    await expect(service.read('t1', 'u1', '')).rejects.toThrow('an attempt is needed');
  });
});
