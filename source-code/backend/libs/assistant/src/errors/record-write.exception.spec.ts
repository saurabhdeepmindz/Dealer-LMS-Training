/**
 * @file    record-write.exception.spec.ts
 * @module  Assistant
 * @story   US-CUS04-007
 * @subtask ST-CUS04-007-BE-02
 * @tc      supporting
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the signal that a record could not be written; the answer is still shown.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RecordWriteException } from './record-write.exception.js';

describe('RecordWriteException', () => {
  it('is a BaseException with a fixed body that holds no question text', () => {
    const e = new RecordWriteException(new Error('row "my number is 9876543210" rejected'));
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([500, 'RECORD_WRITE_FAILED']);
    expect(JSON.stringify(e.toBody('req-12345678'))).not.toContain('9876543210');
  });
});
