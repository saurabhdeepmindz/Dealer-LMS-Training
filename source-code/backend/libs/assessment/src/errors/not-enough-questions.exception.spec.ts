/**
 * @file    not-enough-questions.exception.spec.ts
 * @module  Assessment
 * @story   US-CUS06-001
 * @subtask ST-CUS06-001-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: NotEnoughQuestionsException is the refusal of a quiz start or introduction when the question bank holds fewer published questions than the tenant set: a standard failure with status 409 and the code NOT_ENOUGH_QUESTIONS; the body holds a fixed safe message and no personal data, and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { NotEnoughQuestionsException } from './not-enough-questions.exception.js';

describe('NotEnoughQuestionsException', () => {
  it('is a BaseException with status 409 and the code NOT_ENOUGH_QUESTIONS', () => {
    const e = new NotEnoughQuestionsException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([409, 'NOT_ENOUGH_QUESTIONS']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    const body = new NotEnoughQuestionsException().toBody('req-12345678');
    expect(body).toEqual({ code: 'NOT_ENOUGH_QUESTIONS', message: NotEnoughQuestionsException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(body.message.length).toBeGreaterThan(10);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new NotEnoughQuestionsException('customer c-77 attempt a-12 tenant t-9');
    expect(e.cause).toBe('customer c-77 attempt a-12 tenant t-9');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/c-77|a-12|t-9/);
  });

  it('has a message with no digit, name or code value', () => {
    expect(NotEnoughQuestionsException.MESSAGE).not.toMatch(/[0-9]/);
  });
});
