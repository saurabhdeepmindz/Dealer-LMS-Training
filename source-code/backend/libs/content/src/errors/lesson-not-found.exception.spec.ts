/**
 * @file    lesson-not-found.exception.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-13
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonNotFoundException is a standard refusal with status 404 and the fixed code and message of every missing item, so a lesson that does not exist, one of another tenant and one that is not published look the same; the body names no lesson and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { LessonNotFoundException } from './lesson-not-found.exception.js';

describe('LessonNotFoundException', () => {
  it('is a BaseException with status 404 and the standard code NOT_FOUND', () => {
    const e = new LessonNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([404, 'NOT_FOUND']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    expect(new LessonNotFoundException().toBody('req-12345678')).toEqual({ code: 'NOT_FOUND', message: 'The item was not found.', requestId: 'req-12345678', fields: [] });
  });

  it('gives the same body whatever the reason: a missing lesson, another tenant and an unpublished lesson look the same', () => {
    const bodies = [new LessonNotFoundException(), new LessonNotFoundException('lesson l9 of tenant t2'), new LessonNotFoundException('not published')].map((e) => JSON.stringify(e.toBody('r')));
    expect(new Set(bodies).size).toBe(1);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new LessonNotFoundException('lesson helmet-1 of tenant t-9');
    expect(e.cause).toBe('lesson helmet-1 of tenant t-9');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/helmet|t-9/);
  });
});
