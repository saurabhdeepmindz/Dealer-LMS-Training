/**
 * @file    account-locked.exception.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-12
 * @tc      TC-PLT01-009-S01
 * @ac      AC-US-PLT01-009-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a locked account is refused with the standard error, status 423, a fixed message that names no account and no time,
 * and no internal detail.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { AccountLockedException } from './account-locked.exception.js';

describe('AccountLockedException', () => {
  it('is a BaseException refusal with status 423 and code ACCOUNT_LOCKED', () => {
    const e = new AccountLockedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(423);
    expect(e.code).toBe('ACCOUNT_LOCKED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new AccountLockedException().toBody('req-12345678')).toEqual({
      code: 'ACCOUNT_LOCKED', message: AccountLockedException.MESSAGE, requestId: 'req-12345678', fields: [],
    });
    expect(AccountLockedException.MESSAGE).toBe('The account is locked. Try again later or ask an administrator to unlock it.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new AccountLockedException(new Error('account a-77 locked until 10:32 after 5 failures from 10.0.0.1'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/a-77|10:32|10\.0\.0\.1/);
  });
});
