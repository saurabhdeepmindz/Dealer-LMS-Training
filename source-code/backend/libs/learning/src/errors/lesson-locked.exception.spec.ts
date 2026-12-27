/**
 * @file    lesson-locked.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-15
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonLockedException is the refusal of a lesson in a stage that is not open: a standard failure with status 403 that looks like every other refusal of access, so the answer never tells a locked lesson from one that does not exist; the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { LessonLockedException } from './lesson-locked.exception.js';
import { StageLockedException } from './stage-locked.exception.js';

describe('LessonLockedException', () => {
  it('is a BaseException with status 403 and the standard code ACCESS_DENIED', () => {
    const e = new LessonLockedException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([403, 'ACCESS_DENIED']);
  });

  it('builds the standard body with a fixed message that does not name the lesson or the stage', () => {
    expect(new LessonLockedException().toBody('req-12345678')).toEqual({ code: 'ACCESS_DENIED', message: 'You do not have access to this.', requestId: 'req-12345678', fields: [] });
  });

  it('gives the same body as a locked stage, so the two refusals cannot be told apart', () => {
    expect(JSON.stringify(new LessonLockedException('lesson l3').toBody('r'))).toBe(JSON.stringify(new StageLockedException().toBody('r')));
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new LessonLockedException('lesson education-2 locked for customer c1');
    expect(e.cause).toBe('lesson education-2 locked for customer c1');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/education|c1|locked/i);
  });
});
