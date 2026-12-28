/**
 * @file    assessment-settings-reader.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-13
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AssessmentSettingsReader reads the quiz settings of one tenant through the settings door (never from the request), fills every value the tenant has not set from the defaults, refuses a value that is set but bad, and keeps nothing between calls, so a changed setting is seen at the next read.
 */
import { describe, expect, it } from 'vitest';
import type { AssessmentSettings } from '../interfaces/assessment-settings.interface.js';
import { AssessmentSettingsReader } from './assessment-settings-reader.service.js';
import type { AssessmentSettingsSource, RawAssessmentSettings } from './assessment-settings-reader.service.js';

const DEFAULTS: AssessmentSettings = Object.freeze({ questionCount: 10, passMarkPct: 70, triesLimit: null, retryWaitMinutes: null, vehicleTypes: Object.freeze(['generic', 'two-wheeler']), showRightAnswer: false, keepUnsubmittedDays: 7 });

class Source implements AssessmentSettingsSource {
  readonly asked: string[] = [];
  constructor(public rows: Record<string, RawAssessmentSettings | undefined> = {}) {}
  async quizSettings(tenantId: string): Promise<RawAssessmentSettings | undefined> { this.asked.push(tenantId); return this.rows[tenantId]; }
}

describe('AssessmentSettingsReader.read', () => {
  it('gives the defaults when the tenant has set nothing', async () => {
    const reader = new AssessmentSettingsReader(new Source(), DEFAULTS);
    expect(await reader.read('t1')).toEqual(DEFAULTS);
  });

  it('fills each value the tenant has not set from the defaults and keeps each value it has set', async () => {
    const reader = new AssessmentSettingsReader(new Source({ t1: { questionCount: 15, triesLimit: 3, vehicleTypes: ['generic'] } }), DEFAULTS);
    expect(await reader.read('t1')).toEqual({ ...DEFAULTS, questionCount: 15, triesLimit: 3, vehicleTypes: ['generic'] });
  });

  it('reads the tenant it is asked about and never another one', async () => {
    const source = new Source({ t1: { passMarkPct: 60 }, t2: { passMarkPct: 90 } });
    const reader = new AssessmentSettingsReader(source, DEFAULTS);
    expect((await reader.read('t1')).passMarkPct).toBe(60);
    expect((await reader.read('t2')).passMarkPct).toBe(90);
    expect((await reader.read('t3')).passMarkPct).toBe(70);
    expect(source.asked).toEqual(['t1', 't2', 't3']);
  });

  it('keeps nothing between calls: a changed setting is seen at the next read', async () => {
    const source = new Source({ t1: { passMarkPct: 60 } });
    const reader = new AssessmentSettingsReader(source, DEFAULTS);
    expect((await reader.read('t1')).passMarkPct).toBe(60);
    source.rows.t1 = { passMarkPct: 80 };
    expect((await reader.read('t1')).passMarkPct).toBe(80);
  });

  it('refuses a tenant that is missing or not text', async () => {
    const reader = new AssessmentSettingsReader(new Source(), DEFAULTS);
    for (const bad of ['', '  ', undefined, null, 5]) await expect(reader.read(bad as never)).rejects.toThrow(/tenant is needed/);
  });

  it('refuses a value that is set but bad and names the setting, never the value', async () => {
    for (const [patch, name] of [[{ questionCount: 0 }, 'questionCount'], [{ passMarkPct: 101 }, 'passMarkPct'], [{ triesLimit: 0 }, 'triesLimit'], [{ vehicleTypes: [] }, 'vehicleTypes'], [{ showRightAnswer: 'yes' }, 'showRightAnswer'], [{ keepUnsubmittedDays: 9999 }, 'keepUnsubmittedDays']] as const) {
      const reader = new AssessmentSettingsReader(new Source({ t1: patch as RawAssessmentSettings }), DEFAULTS);
      await expect(reader.read('t1')).rejects.toThrow(`AssessmentSettingsReader.read: the setting ${name} is not valid`);
    }
  });

  it('gives back a copy that cannot change the defaults', async () => {
    const reader = new AssessmentSettingsReader(new Source(), DEFAULTS);
    const got = await reader.read('t1');
    expect(Object.isFrozen(got)).toBe(true);
    expect(Object.isFrozen(got.vehicleTypes)).toBe(true);
    expect(got.vehicleTypes).not.toBe(DEFAULTS.vehicleTypes);
  });
});
