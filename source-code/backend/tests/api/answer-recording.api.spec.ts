/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/answer-recording.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-007-IN-01
 * @story US-CUS04-007
 * @contract none (internal)
 * @tc TC-CUS04-007-P01, P02, S01, S02
 * @slice 7  @action new  @kind test
 */

/** In plain words: walks the recording of one answer with the real audit writer and log masker: what is stored, what is audited and what happens when a write fails. */
import { describe, expect, it } from 'vitest';
import { AnswerRecordingService, InMemoryAnswerLog, InMemoryUnansweredQuestions } from '@libs/assistant';
import type { AnsweredQuestion } from '@libs/assistant';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';

const AT = Date.parse('2026-12-28T17:30:00.000Z');
const keys = { async getKey() { return Buffer.alloc(32, 2); } };
const build = () => {
  const unanswered = new InMemoryUnansweredQuestions();
  const log = new InMemoryAnswerLog();
  const entries = new InMemoryAuditEntryRepository();
  let n = 0;
  const audit = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), entries, new LogMasker(), () => AT + (n += 1), () => `e-${n}`);
  const alarms: string[] = [];
  const service = new AnswerRecordingService({ tenant: { requireTenant: () => 't1' }, unanswered, log, audit, events: { emit: (kind) => void alarms.push(kind) }, now: () => AT });
  return { service, unanswered, log, entries, alarms };
};
const asked = (more: Partial<AnsweredQuestion> = {}): AnsweredQuestion => ({ key: 'q-1', customerId: 'c1', dealerId: 'd1', question: 'My number is 9876543210. Why does my bike skid?', answer: { kind: 'none' }, shown: true, ...more });

describe('AnswerRecordingApiSpec', () => {
  it('TC-CUS04-007-P01 and S01: records a question with no approved answer without the mobile number', async () => {
    const w = build();
    await w.service.afterAnswer(asked());
    expect(w.unanswered.records).toHaveLength(1);
    expect(JSON.stringify([w.unanswered.records, w.log.entries, await w.entries.last('t1')])).not.toContain('9876543210');
  });

  it('TC-CUS04-007-P02: a model answer carries the label and is listed as unanswered', async () => {
    const w = build();
    await expect(w.service.afterAnswer(asked({ answer: { kind: 'model', model: 'm-1' } }))).resolves.toEqual({ label: 'Agent response' });
    expect(w.unanswered.records).toHaveLength(1);
  });

  it('TC-CUS04-007-S02: every answer writes one audit entry', async () => {
    const w = build();
    await w.service.afterAnswer(asked({ answer: { kind: 'approved', version: 'v3' } }));
    const entry = await w.entries.last('t1');
    expect(entry).toMatchObject({ actor_id: 'c1', unit_id: 'd1', kind: 'action', result: 'success' });
    expect(entry?.what).toContain('version=v3');
  });

  it('raises the alarm and still returns when a write fails', async () => {
    const w = build();
    w.unanswered.failNext(new Error('down'));
    const out = await w.service.afterAnswer(asked());
    expect(out.failure?.code).toBe('RECORD_WRITE_FAILED');
    expect(w.alarms).toEqual(['assistant_answer_record_failed']);
  });
});
