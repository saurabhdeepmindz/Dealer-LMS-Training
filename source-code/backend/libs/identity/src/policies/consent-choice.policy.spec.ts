/**
 * @file    consent-choice.policy.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the learning record cannot be withdrawn (standard 422 naming the field); messages and improving the lessons can, and a repeated name is one choice.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ConsentChoicePolicy } from './consent-choice.policy.js';

const policy = new ConsentChoicePolicy();
const fieldsOf = (choices: unknown): string[] => {
  try {
    policy.assertWithdrawable(choices as never);
    return [];
  } catch (e) {
    expect(e).toBeInstanceOf(BaseException);
    expect((e as BaseException).status).toBe(422);
    expect((e as BaseException).code).toBe('VALIDATION_FAILED');
    return (e as BaseException).fields.map((f) => f.field);
  }
};

describe('ConsentChoicePolicy.assertWithdrawable', () => {
  it('lets messages and improve-lessons be withdrawn, alone or together', () => {
    expect(policy.assertWithdrawable(['messages'])).toEqual(['messages']);
    expect(policy.assertWithdrawable(['improve-lessons'])).toEqual(['improve-lessons']);
    expect(policy.assertWithdrawable(['messages', 'improve-lessons'])).toEqual(['messages', 'improve-lessons']);
  });

  it('a choice named twice is one choice, and an empty list withdraws nothing', () => {
    expect(policy.assertWithdrawable(['messages', 'messages'])).toEqual(['messages']);
    expect(policy.assertWithdrawable([])).toEqual([]);
  });

  it('refuses the learning record with the standard 422 naming the field, even among allowed ones', () => {
    expect(fieldsOf(['learning-record'])).toEqual(['learningRecord']);
    expect(fieldsOf(['messages', 'learning-record'])).toEqual(['learningRecord']);
  });

  it('refuses a choice that does not exist and a list that is not a list', () => {
    expect(fieldsOf(['photos'])).toEqual(['photos']);
    expect(fieldsOf('messages')).toEqual(['choices']);
    expect(fieldsOf(undefined)).toEqual(['choices']);
  });
});
