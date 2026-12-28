/**
 * @file    assessment.spec.ts
 * @module  Config
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-16
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AssessmentConfig gives the quiz settings that hold when a tenant has set nothing (10 questions, pass mark 70 percent, no limit of tries, Generic and Two-wheeler questions, right answer not shown, an unsubmitted attempt kept 7 days); a value in the settings replaces its default; a value that is present but bad stops the start-up and names the setting, never its value.
 */
import { describe, expect, it } from 'vitest';
import { ConfigInvalidException } from '@libs/core';
import { isAssessmentSettings } from '../libs/assessment/src/interfaces/assessment-settings.interface.js';
import { AssessmentConfig } from './assessment.js';

const refusal = (fn: () => unknown): ConfigInvalidException => {
  try { fn(); } catch (e) { return e as ConfigInvalidException; }
  throw new Error('expected a refusal');
};

describe('AssessmentConfig', () => {
  it('gives the suggested defaults when nothing is set, as a whole well-formed set that cannot be changed', () => {
    const d = new AssessmentConfig({}).defaults();
    expect(d).toEqual({ questionCount: 10, passMarkPct: 70, triesLimit: null, retryWaitMinutes: null, vehicleTypes: ['generic', 'two-wheeler'], showRightAnswer: false, keepUnsubmittedDays: 7 });
    expect(isAssessmentSettings(d)).toBe(true);
    expect(Object.isFrozen(d)).toBe(true);
    expect(Object.isFrozen(d.vehicleTypes)).toBe(true);
    expect(new AssessmentConfig().defaults()).toEqual(d);
  });

  it('reads each number from the settings and treats a blank as not set', () => {
    const d = new AssessmentConfig({ ASM_QUESTION_COUNT: '15', ASM_PASS_MARK_PCT: '80', ASM_TRIES_LIMIT: '3', ASM_KEEP_UNSUBMITTED_DAYS: '14' }).defaults();
    expect([d.questionCount, d.passMarkPct, d.triesLimit, d.keepUnsubmittedDays]).toEqual([15, 80, 3, 14]);
    const blank = new AssessmentConfig({ ASM_QUESTION_COUNT: '  ', ASM_TRIES_LIMIT: '' }).defaults();
    expect([blank.questionCount, blank.triesLimit]).toEqual([10, null]);
  });

  it('stops the start-up for a value that is present but out of its range or not a whole number, and names the setting only', () => {
    const cases: Array<[string, string]> = [['ASM_QUESTION_COUNT', '0'], ['ASM_QUESTION_COUNT', '101'], ['ASM_PASS_MARK_PCT', '0'], ['ASM_PASS_MARK_PCT', '101'], ['ASM_TRIES_LIMIT', '0'], ['ASM_KEEP_UNSUBMITTED_DAYS', '366'], ['ASM_QUESTION_COUNT', 'ten'], ['ASM_PASS_MARK_PCT', '7.5'], ['ASM_TRIES_LIMIT', '-2']];
    for (const [name, value] of cases) {
      const e = refusal(() => new AssessmentConfig({ [name]: value }).defaults());
      expect(e).toBeInstanceOf(ConfigInvalidException);
      expect(e.setting).toBe(name);
      expect(e.message).toBe(`The setting ${name} is invalid.`);
      expect(e.toBody('r').message).toBe(`The setting ${name} is invalid.`);
    }
  });
});
