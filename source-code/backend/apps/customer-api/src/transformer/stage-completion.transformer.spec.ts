/**
 * @file    stage-completion.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-03
 * @tc      TC-CUS03-006-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stage completion answer carries the counts, the three stage states, the next step and (Assessment only) the quiz result and retake flag, and nothing else, so no tenant, customer or personal field leaves even if the input held one; the log line holds ids and counts only; an input that is not shaped as the contract says is refused.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { StageCompletionTransformer } from './stage-completion.transformer.js';

const summary = { stageId: 's1', order: 1, tipsSeen: 3, tipsTotal: 4, stages: [{ stageId: 's1', name: 'One', state: 'done' }, { stageId: 's2', name: 'Two', state: 'open' }], next: { kind: 'stage', stageId: 's2', label: 'Start: Two' } };

describe('TC-CUS03-006-S02 only the stage summary is returned or logged', () => {
  it('S02 answers {data} with exactly the fields of the contract', () => {
    const out = new StageCompletionTransformer().toResponse(summary as never);
    expect(out).toEqual({ data: summary });
    expect(Object.keys(out.data).sort()).toEqual(['next', 'order', 'stageId', 'stages', 'tipsSeen', 'tipsTotal']);
  });

  it('S02 keeps the quiz result, retake flag and assistant first name when present', () => {
    const full = { ...summary, next: { kind: 'result', stageId: 's2', label: 'See your quiz result' }, result: { score: 40, passMark: 60, passed: false }, retake: true, assistant: { firstName: 'Asha' } };
    expect(new StageCompletionTransformer().toResponse(full as never).data).toEqual(full);
  });

  it('S02 leaves out every field not in the contract, at every level', () => {
    const dirty = { ...summary, tenantId: 't1', customerId: 'c1', stages: summary.stages.map((s) => ({ ...s, internalOrder: 9 })), next: { ...summary.next, url: 'u' }, result: undefined, assistant: undefined, mobileNumber: '9000000000' };
    const text = JSON.stringify(new StageCompletionTransformer().toResponse(dirty as never));
    for (const word of ['tenantId', 'customerId', 'internalOrder', '"url"', 'mobileNumber', '9000000000']) expect(text).not.toContain(word);
  });

  it('S02 refuses an input that is not shaped as the contract says', () => {
    const t = new StageCompletionTransformer();
    expect(() => t.toResponse({ ...summary, stages: 'x' } as never)).toThrow(/contract/);
    expect(() => t.toResponse({ ...summary, next: undefined } as never)).toThrow(/contract/);
    expect(() => t.toResponse(null as never)).toThrow();
  });

  it('S02 the log line holds the event, stage id, counts and next kind only', () => {
    const line = new StageCompletionTransformer(undefined, new LogMasker()).toLog({ ...summary, assistant: { firstName: 'Asha' } } as never);
    expect(line).toEqual({ event: 'stage_completed', stageId: 's1', tipsSeen: 3, tipsTotal: 4, nextKind: 'stage' });
    expect(JSON.stringify(line)).not.toMatch(/Asha|One|Two/);
  });

  it('S02 a stage id that looks like a secret pair is masked in the log line', () => {
    const line = new StageCompletionTransformer(undefined, new LogMasker()).toLog({ ...summary, stageId: 'password=abc123' } as never);
    expect(JSON.stringify(line)).not.toContain('abc123');
  });
});
