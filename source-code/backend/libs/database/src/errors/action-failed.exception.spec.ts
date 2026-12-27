/**
 * @file    action-failed.exception.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-07
 * @tc      TC-PLT01-006-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when a step of an action fails, the caller gets the standard error with one fixed text; the cause stays in the log.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ActionFailedException } from './action-failed.exception.js';

describe('ActionFailedException', () => {
  it('is a BaseException with status 500 and code ACTION_FAILED', () => {
    const e = new ActionFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    expect(e.code).toBe('ACTION_FAILED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new ActionFailedException().toBody('req-12345678')).toEqual({
      code: 'ACTION_FAILED',
      message: ActionFailedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('keeps the cause for the log but never puts it in the body', () => {
    const e = new ActionFailedException(new Error('insert into course failed: db host 10.1.2.3 refused'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/10\.1\.2\.3|insert into|course/);
  });

  it('says that nothing was changed (the earlier writes are undone)', () => {
    expect(ActionFailedException.MESSAGE).toMatch(/nothing was changed/i);
  });
});
