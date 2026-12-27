/**
 * @file    stage-completion-response.dto.spec.ts
 * @module  Customer API
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageCompletionResponseDto names the fields of the answer of API-PRG-06 (counts, the three stage states, the next step, and for the Assessment the quiz result, the retake flag and the assistant first name) and `matches` accepts an answer with exactly those fields and refuses anything else.
 */
import { describe, expect, it } from 'vitest';
import { StageCompletionResponseDto } from './stage-completion-response.dto.js';

const good = (over: Record<string, unknown> = {}) => ({ stageId: 's1', order: 1, tipsSeen: 3, tipsTotal: 4, stages: [{ stageId: 's1', name: 'One', state: 'done' }, { stageId: 's2', name: 'Two', state: 'open' }], next: { kind: 'stage', stageId: 's2', label: 'Start: Two' }, ...over });

describe('StageCompletionResponseDto.matches', () => {
  it('accepts a summary, one with a quiz result and retake, and one with the assistant first name', () => {
    expect(StageCompletionResponseDto.matches(good())).toBe(true);
    expect(StageCompletionResponseDto.matches(good({ next: { kind: 'result', stageId: 's2', label: 'See your quiz result' }, result: { score: 40, passMark: 60, passed: false }, retake: true }))).toBe(true);
    expect(StageCompletionResponseDto.matches(good({ assistant: { firstName: 'Asha' } }))).toBe(true);
  });

  it('refuses an extra field at the top, in a stage, in the next step, in the result and in the assistant part', () => {
    expect(StageCompletionResponseDto.matches(good({ tenantId: 't1' }))).toBe(false);
    expect(StageCompletionResponseDto.matches(good({ stages: [{ stageId: 's1', name: 'One', state: 'done', order: 1 }] }))).toBe(false);
    expect(StageCompletionResponseDto.matches(good({ next: { kind: 'stage', stageId: 's2', label: 'x', url: 'u' } }))).toBe(false);
    expect(StageCompletionResponseDto.matches(good({ result: { score: 1, passMark: 2, passed: false, answers: [] } }))).toBe(false);
    expect(StageCompletionResponseDto.matches(good({ assistant: { firstName: 'A', mobile: '9' } }))).toBe(false);
  });

  it('refuses a missing field and a field of the wrong type or value', () => {
    for (const bad of [null, 'x', [], {}, good({ order: '1' }), good({ tipsSeen: undefined }), good({ stages: 'x' }), good({ stages: [{ stageId: 's1', name: 'One', state: 'finished' }] }), good({ next: { kind: 'video', stageId: 's2', label: 'x' } }), good({ next: undefined }), good({ retake: 'yes' }), good({ result: { score: '1', passMark: 2, passed: true } }), good({ assistant: { firstName: 5 } })]) {
      expect(StageCompletionResponseDto.matches(bad)).toBe(false);
    }
  });

  it('names the fields', () => {
    expect(StageCompletionResponseDto.FIELDS).toEqual(['stageId', 'order', 'tipsSeen', 'tipsTotal', 'stages', 'next', 'result', 'retake', 'assistant']);
    expect(StageCompletionResponseDto.STAGE_FIELDS).toEqual(['stageId', 'name', 'state']);
    expect(StageCompletionResponseDto.NEXT_FIELDS).toEqual(['kind', 'stageId', 'label']);
    expect(StageCompletionResponseDto.RESULT_FIELDS).toEqual(['score', 'passMark', 'passed']);
  });
});
