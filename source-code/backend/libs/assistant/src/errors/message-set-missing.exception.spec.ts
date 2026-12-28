/**
 * @file    message-set-missing.exception.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-08
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the signal that a tenant has no message set of its own; the standard wording is then used.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { MessageSetMissingException } from './message-set-missing.exception.js';

describe('MessageSetMissingException', () => {
  it('is a BaseException with a fixed code and body that keeps the reason out', () => {
    const e = new MessageSetMissingException('tenant t-9 has no row');
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([404, 'MESSAGE_SET_MISSING']);
    expect(JSON.stringify(e.toBody('req-12345678'))).not.toContain('t-9');
    expect(e.cause).toBe('tenant t-9 has no row');
  });
});
