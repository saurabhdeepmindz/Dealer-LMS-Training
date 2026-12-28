/**
 * @file    assessment-settings.interface.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AssessmentSettings is the typed set of the tenant's quiz settings (number of questions, pass mark, limit of tries, vehicle types, right-answer switch, keeping time of an unsubmitted attempt and the wait between tries); isAssessmentSettings accepts a whole well-formed set and refuses anything else.
 */
import { describe, expect, it } from 'vitest';
import { isAssessmentSettings } from './assessment-settings.interface.js';
import type { AssessmentSettings } from './assessment-settings.interface.js';

const GOOD: AssessmentSettings = { questionCount: 10, passMarkPct: 70, triesLimit: null, retryWaitMinutes: null, vehicleTypes: ['generic', 'two-wheeler'], showRightAnswer: false, keepUnsubmittedDays: 7 };

describe('isAssessmentSettings', () => {
  it('accepts a whole set, with or without a limit of tries', () => {
    expect(isAssessmentSettings(GOOD)).toBe(true);
    expect(isAssessmentSettings({ ...GOOD, triesLimit: 3, retryWaitMinutes: 30 })).toBe(true);
  });

  it('refuses a value that is not an object, an array and a set with an unknown or a missing key', () => {
    for (const bad of [null, undefined, 5, 'x', [], [GOOD]]) expect(isAssessmentSettings(bad)).toBe(false);
    expect(isAssessmentSettings({ ...GOOD, extra: 1 })).toBe(false);
    const { passMarkPct: _omit, ...rest } = GOOD;
    expect(isAssessmentSettings(rest)).toBe(false);
  });

  it('refuses a number outside its range or not whole', () => {
    for (const patch of [{ questionCount: 0 }, { questionCount: 101 }, { questionCount: 7.5 }, { passMarkPct: 0 }, { passMarkPct: 101 }, { triesLimit: 0 }, { triesLimit: 2.5 }, { retryWaitMinutes: 0 }, { keepUnsubmittedDays: 0 }, { keepUnsubmittedDays: 366 }, { questionCount: '10' }]) {
      expect(isAssessmentSettings({ ...GOOD, ...patch }), JSON.stringify(patch)).toBe(false);
    }
  });

  it('refuses an empty list of vehicle types, a type that is not text and a switch that is not true or false', () => {
    for (const patch of [{ vehicleTypes: [] }, { vehicleTypes: [''] }, { vehicleTypes: [1] }, { vehicleTypes: 'generic' }, { showRightAnswer: 'no' }]) {
      expect(isAssessmentSettings({ ...GOOD, ...patch }), JSON.stringify(patch)).toBe(false);
    }
  });
});
