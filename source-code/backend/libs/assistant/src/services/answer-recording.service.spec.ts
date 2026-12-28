/**
 * @file    answer-recording.service.spec.ts
 * @module  Assistant
 * @story   US-CUS04-007
 * @subtask ST-CUS04-007-BE-01
 * @tc      TC-CUS04-007-J01, J02, S01, S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: after each answer: the unanswered question without personal details, the answer log and the audit entry; a failed write never blocks the answer.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryAnswerLog } from '../ports/answer-log.fakes.js';
import { InMemoryUnansweredQuestions } from '../ports/unanswered-question.fakes.js';
import { AnswerRecordingService, ANSWER_RECORD_FAILED_EVENT, MODEL_LABEL } from './answer-recording.service.js';
import type { AnsweredQuestion } from './answer-recording.service.js';

const NOW = Date.parse('2026-12-28T17:30:00.000Z');
const build = () => {
  const unanswered = new InMemoryUnansweredQuestions();
  const log = new InMemoryAnswerLog();
  const audited: Array<{ what: string; result: string; actorId?: string; tenantId?: string }> = [];
  const alarms: Array<{ kind: string; detail: unknown }> = [];
  let auditDown = false;
  const service = new AnswerRecordingService({
    tenant: { requireTenant: () => 't1' }, unanswered, log, now: () => NOW,
    audit: { record: async (e) => { if (auditDown) throw new Error('audit down'); audited.push(e); return {}; } },
    events: { emit: (kind, detail) => void alarms.push({ kind, detail }) },
  });
  return { service, unanswered, log, audited, alarms, breakAudit: () => { auditDown = true; } };
};
const asked = (more: Partial<AnsweredQuestion> = {}): AnsweredQuestion => ({ key: 'q-1', customerId: 'c1', dealerId: 'd1', question: 'Why does my bike skid?', answer: { kind: 'none' }, shown: true, ...more });

describe('AnswerRecordingService.afterAnswer', () => {
  it('TC-CUS04-007-J01: stores one unanswered record with the text, the dealer and the date, and no customer', async () => {
    const w = build();
    await w.service.afterAnswer(asked());
    expect(w.unanswered.records).toEqual([{ tenantId: 't1', dealerId: 'd1', text: 'Why does my bike skid?', askedAt: '2026-12-28T17:30:00.000Z' }]);
    expect(JSON.stringify(w.unanswered.records)).not.toContain('c1');
  });

  it('records nothing as unanswered when an approved answer was given', async () => {
    const w = build();
    await w.service.afterAnswer(asked({ answer: { kind: 'approved', version: 'v3' } }));
    expect(w.unanswered.records).toEqual([]);
    expect(w.log.entries).toHaveLength(1);
  });

  it('TC-CUS04-007-J02: a model answer carries the tenant label, is logged for review and is listed as unanswered', async () => {
    const w = build();
    await expect(w.service.afterAnswer(asked({ answer: { kind: 'model', model: 'm-1' } }))).resolves.toEqual({ label: MODEL_LABEL });
    await expect(build().service.afterAnswer(asked({ answer: { kind: 'model', label: 'Ask Asha' } }))).resolves.toEqual({ label: 'Ask Asha' });
    expect(w.log.entries[0]).toMatchObject({ answerKind: 'model', model: 'm-1', label: 'Agent response' });
    expect(w.unanswered.records).toHaveLength(1);
  });

  it('TC-CUS04-007-S01: no mobile number, e-mail or name of the customer is stored or audited', async () => {
    const w = build();
    await w.service.afterAnswer(asked({ customerName: 'Ravi Kumar', question: 'I am Ravi Kumar, call 98765 43210 or +91-9876543210 or ९८७६५४३२१०, mail ravi.k@example.com. My number is 9 8 7 6 5 4 3 2 1 0' }));
    const stored = JSON.stringify([w.unanswered.records, w.log.entries, w.audited.map((a) => a.what)]);
    expect(stored).not.toMatch(/Ravi|Kumar|98765|43210|९८७६५|example\.com|9 8 7 6/);
    expect(stored).toContain('***');
  });

  it('keeps ordinary numbers such as a speed or a model in the question', async () => {
    const w = build();
    await w.service.afterAnswer(asked({ question: 'Is 80 km per hour safe on a 125 cc bike in 2026?' }));
    expect(w.unanswered.records[0]?.text).toBe('Is 80 km per hour safe on a 125 cc bike in 2026?');
  });

  it('TC-CUS04-007-S02: writes one audit entry with the question, the answer version or model, the time and the result', async () => {
    const w = build();
    await w.service.afterAnswer(asked({ answer: { kind: 'approved', version: 'v3' } }));
    expect(w.audited).toHaveLength(1);
    expect(w.audited[0]).toMatchObject({ actorId: 'c1', tenantId: 't1', result: 'success' });
    for (const part of ['Why does my bike skid?', 'version=v3', 'kind=approved', 'at=2026-12-28T17:30:00.000Z']) expect(w.audited[0]?.what).toContain(part);
    const failed = build();
    await failed.service.afterAnswer(asked({ shown: false }));
    expect(failed.audited[0]?.result).toBe('failure');
  });

  it('has no second effect when the same question is sent twice', async () => {
    const w = build();
    await w.service.afterAnswer(asked());
    await w.service.afterAnswer(asked());
    expect([w.unanswered.records.length, w.audited.length, w.log.entries.length]).toEqual([1, 1, 1]);
  });

  it('never blocks the answer when a write fails: the alarm is raised without the question text, and the other writes are still made', async () => {
    const w = build();
    w.log.failNext(new Error('log down'));
    await expect(w.service.afterAnswer(asked())).resolves.toMatchObject({ failure: { code: 'RECORD_WRITE_FAILED' } });
    expect([w.unanswered.records.length, w.audited.length]).toEqual([1, 1]);
    expect(w.alarms.map((a) => a.kind)).toEqual([ANSWER_RECORD_FAILED_EVENT]);
    expect(JSON.stringify(w.alarms)).not.toContain('skid');
    const other = build();
    other.breakAudit();
    other.unanswered.failNext(new Error('down'));
    await expect(other.service.afterAnswer(asked())).resolves.toMatchObject({ failure: { code: 'RECORD_WRITE_FAILED' } });
    expect(other.log.entries).toHaveLength(1);
  });
});
