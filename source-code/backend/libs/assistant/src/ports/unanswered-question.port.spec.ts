/**
 * @file    unanswered-question.port.spec.ts
 * @module  Assistant
 * @story   US-CUS04-007
 * @subtask PLAN (S19 Task 11)
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stubs of the two doors to EPIC-CUS-05 keep what they are given and can be told to fail.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryAnswerLog } from './answer-log.fakes.js';
import type { AnswerLogPort } from './answer-log.port.js';
import { InMemoryUnansweredQuestions } from './unanswered-question.fakes.js';
import type { UnansweredQuestionPort } from './unanswered-question.port.js';

const entry = { tenantId: 't1', key: 'k1', question: 'q', answerKind: 'approved' as const, result: 'shown' as const, at: '2026-12-28T10:00:00.000Z' };

describe('the contract of UnansweredQuestionPort', () => {
  it('keeps the record in memory', async () => {
    const fake = new InMemoryUnansweredQuestions();
    const port: UnansweredQuestionPort = fake;
    await port.record({ tenantId: 't1', dealerId: 'd1', text: 'q', askedAt: entry.at });
    expect(fake.records).toEqual([{ tenantId: 't1', dealerId: 'd1', text: 'q', askedAt: entry.at }]);
    fake.failNext(new Error('down'));
    await expect(port.record({ tenantId: 't1', text: 'q', askedAt: entry.at })).rejects.toThrow('down');
  });
});

describe('the contract of AnswerLogPort', () => {
  it('makes one entry for one question, however often it is sent', async () => {
    const fake = new InMemoryAnswerLog();
    const port: AnswerLogPort = fake;
    await expect(port.append(entry)).resolves.toEqual({ isNew: true });
    await expect(port.append(entry)).resolves.toEqual({ isNew: false });
    await expect(port.append({ ...entry, tenantId: 't2' })).resolves.toEqual({ isNew: true });
    expect(fake.entries).toHaveLength(2);
    fake.failNext(new Error('down'));
    await expect(port.append(entry)).rejects.toThrow('down');
  });
});
