/**
 * @file    assessment-result.total.spec.ts
 * @module  Learning
 * @story   US-CUS03-011
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a quiz result may say out of how many questions the score is, so the stage-complete screen can show "8 out of 10"; a total below the score is refused, and the answer of API-PRG-06 accepts the field.
 */
import { describe, expect, it } from 'vitest';
import { StageCompletionResponseDto } from '../../../../apps/customer-api/src/dtos/programme/stage-completion-response.dto.js';
import { isAssessmentResult } from './assessment-result.port.js';

const result = { score: 8, passMark: 7, passed: true, attempts: 1 };
const answer = { stageId: 's3', order: 3, tipsSeen: 1, tipsTotal: 1, stages: [], next: { kind: 'result', stageId: 's3', label: 'x' } };

describe('the optional total of a quiz result', () => {
  it('is accepted when it is a whole number not below the score or the pass mark', () => {
    expect(isAssessmentResult({ ...result, total: 10 })).toBe(true);
    expect(isAssessmentResult(result)).toBe(true);
  });

  it('is refused when below the score or the pass mark, or not a whole number', () => {
    for (const total of [7, 6, 9.5, '10']) expect(isAssessmentResult({ ...result, total }), String(total)).toBe(false);
  });

  it('is allowed in the answer of API-PRG-06, which stays valid without it', () => {
    const r = { score: 8, passMark: 7, passed: true };
    expect(StageCompletionResponseDto.matches({ ...answer, result: { ...r, total: 10 } })).toBe(true);
    expect(StageCompletionResponseDto.matches({ ...answer, result: r })).toBe(true);
    expect(StageCompletionResponseDto.matches({ ...answer, result: { ...r, total: '10' } })).toBe(false);
    expect(StageCompletionResponseDto.matches({ ...answer, result: { score: 8, passed: true, total: 10 } })).toBe(false);
  });
});
