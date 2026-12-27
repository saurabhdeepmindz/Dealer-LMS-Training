/**
 * @file    programme-not-found.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-13
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeNotFoundException is a standard failure with status 404 and the standard code NOT_FOUND, the same body for a programme that cannot be found for the tenant; the body holds no name, number or tenant and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ProgrammeNotFoundException } from './programme-not-found.exception.js';

describe('ProgrammeNotFoundException', () => {
  it('is a BaseException with status 404 and the standard code NOT_FOUND', () => {
    const e = new ProgrammeNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([404, 'NOT_FOUND']);
  });

  it('builds the standard body with a fixed message', () => {
    expect(new ProgrammeNotFoundException().toBody('req-12345678')).toEqual({ code: 'NOT_FOUND', message: 'The item was not found.', requestId: 'req-12345678', fields: [] });
  });

  it('gives the same body whatever the reason: nothing tells a missing item from one that is not offered', () => {
    const bodies = [new ProgrammeNotFoundException(), new ProgrammeNotFoundException('tenant t-9 module reaction time'), new ProgrammeNotFoundException('child name asha')].map((e) => JSON.stringify(e.toBody('r')));
    expect(new Set(bodies).size).toBe(1);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new ProgrammeNotFoundException('tenant t-9 module reaction time for customer 98XXXXXX12');
    expect(e.cause).toBe('tenant t-9 module reaction time for customer 98XXXXXX12');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/t-9|98XXXXXX12|reaction/);
  });
});
