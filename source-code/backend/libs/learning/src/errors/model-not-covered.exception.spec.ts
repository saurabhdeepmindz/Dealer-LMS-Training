/**
 * @file    model-not-covered.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ModelNotCoveredException is the signal that turns a lesson open into general tips (a customer with no model, or a model the tenant does not cover). It is not an error body: it is a plain signal that a caller catches, carries a safe code and message, holds no personal data and says which of the two reasons applies without naming a model.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ModelNotCoveredException } from './model-not-covered.exception.js';

describe('ModelNotCoveredException', () => {
  it('is a signal with a safe code and message and is not a BaseException that the error filter would answer', () => {
    const e = new ModelNotCoveredException('none');
    expect(e).toBeInstanceOf(Error);
    expect(e).not.toBeInstanceOf(BaseException);
    expect([e.code, e.message]).toEqual(['MODEL_NOT_COVERED', 'No tips for this model yet; general tips apply.']);
  });

  it('says whether the customer has no model or the model is not covered, and nothing else', () => {
    expect(new ModelNotCoveredException('none').reason).toBe('none');
    expect(new ModelNotCoveredException('not-covered').reason).toBe('not-covered');
  });

  it('holds no model name, number or tenant: the message is the same for both reasons', () => {
    expect(new ModelNotCoveredException('none').message).toBe(new ModelNotCoveredException('not-covered').message);
    expect(JSON.stringify(new ModelNotCoveredException('not-covered'))).not.toMatch(/\d{6,}|tenant|mobile/i);
  });

  it('refuses a made-up reason by falling back to the safe one', () => {
    expect(new ModelNotCoveredException('anything else' as never).reason).toBe('not-covered');
  });
});
