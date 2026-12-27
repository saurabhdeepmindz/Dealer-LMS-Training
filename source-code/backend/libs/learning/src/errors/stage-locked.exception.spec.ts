/**
 * @file    stage-locked.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageLockedException is a standard refusal with status 403 that looks like every other refusal of access: the body holds the standard code and message, never says whether the stage exists, and carries no name, number or tenant; the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { StageLockedException } from './stage-locked.exception.js';

describe('StageLockedException', () => {
  it('is a BaseException with status 403 and the standard code ACCESS_DENIED', () => {
    const e = new StageLockedException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([403, 'ACCESS_DENIED']);
  });

  it('builds the standard body with a fixed message that does not name the stage', () => {
    expect(new StageLockedException().toBody('req-12345678')).toEqual({ code: 'ACCESS_DENIED', message: 'You do not have access to this.', requestId: 'req-12345678', fields: [] });
  });

  it('gives the same body whatever the reason: the answer never tells a locked stage from one that does not exist', () => {
    const bodies = [new StageLockedException(), new StageLockedException('stage s2 is locked for customer c1'), new StageLockedException('no such stage')].map((e) => JSON.stringify(e.toBody('r')));
    expect(new Set(bodies).size).toBe(1);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new StageLockedException('stage education locked for tenant t-9');
    expect(e.cause).toBe('stage education locked for tenant t-9');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/education|t-9|locked/i);
  });
});
