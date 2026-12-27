/**
 * @file    one-time-code.spec.ts
 * @module  Config
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-11
 * @tc      TC-CUS01-004-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the one-time code numbers come from typed central settings: the defaults hold, values from the settings are read, and a bad value stops the start-up naming the setting.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ConfigInvalidException } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { OneTimeCodeConfig } from './one-time-code.js';

const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('OneTimeCodeConfig.values', () => {
  it('S04 gives the suggested numbers when nothing is set: length 6, life 5 minutes, 5 tries, 30 seconds, 5 an hour, lock 15 minutes', () => {
    expect(new OneTimeCodeConfig({}).values()).toEqual({ codeLength: 6, lifeSeconds: 300, maxTries: 5, resendWaitSeconds: 30, requestsPerHour: 5, lockSeconds: 900 });
    expect(new OneTimeCodeConfig().values().codeLength).toBe(6);
  });

  it('S04 reads each value from the settings', () => {
    const v = new OneTimeCodeConfig({ OTC_CODE_LENGTH: '8', OTC_LIFE_SECONDS: '600', OTC_MAX_TRIES: '3', OTC_RESEND_WAIT_SECONDS: '60', OTC_REQUESTS_PER_HOUR: '10', OTC_LOCK_SECONDS: '1800' }).values();
    expect(v).toEqual({ codeLength: 8, lifeSeconds: 600, maxTries: 3, resendWaitSeconds: 60, requestsPerHour: 10, lockSeconds: 1800 });
  });

  it('S04 treats a blank value as not set', () => {
    expect(new OneTimeCodeConfig({ OTC_MAX_TRIES: '  ' }).values().maxTries).toBe(5);
    expect(new OneTimeCodeConfig({ OTC_MAX_TRIES: undefined }).values().maxTries).toBe(5);
  });

  it.each([
    ['OTC_CODE_LENGTH', ['3', '9', '6.5', 'six', '-6', '0']],
    ['OTC_LIFE_SECONDS', ['59', '3601', '1e3', '']],
    ['OTC_MAX_TRIES', ['0', '11', 'five']],
    ['OTC_RESEND_WAIT_SECONDS', ['4', '601']],
    ['OTC_REQUESTS_PER_HOUR', ['0', '61']],
    ['OTC_LOCK_SECONDS', ['59', '86401']],
  ])('S04 stops the start-up and names %s for a bad value', (name, bad) => {
    for (const value of bad) {
      if (value === '') continue;
      const e = refusal(() => new OneTimeCodeConfig({ [name]: value }).values());
      expect(e.setting).toBe(name);
      expect(e.toBody('req-12345678').message).toBe(`The setting ${name} is invalid.`);
    }
  });

  it('S04 accepts each limit of the allowed range and refuses one outside it', () => {
    expect(new OneTimeCodeConfig({ OTC_MAX_TRIES: '1' }).values().maxTries).toBe(1);
    expect(new OneTimeCodeConfig({ OTC_MAX_TRIES: '10' }).values().maxTries).toBe(10);
    expect(() => new OneTimeCodeConfig({ OTC_MAX_TRIES: '11' }).values()).toThrow();
  });

  it('gives a frozen result that a service cannot change', () => {
    const v = new OneTimeCodeConfig({}).values();
    expect(Object.isFrozen(v)).toBe(true);
    expect(() => { (v as { maxTries: number }).maxTries = 99; }).toThrow();
  });

  it('S04 the example settings file names every setting with the suggested number', () => {
    const file = readFileSync(join(import.meta.dirname, 'settings.example.env'), 'utf8');
    for (const line of ['OTC_CODE_LENGTH=6', 'OTC_LIFE_SECONDS=300', 'OTC_MAX_TRIES=5', 'OTC_RESEND_WAIT_SECONDS=30', 'OTC_REQUESTS_PER_HOUR=5', 'OTC_LOCK_SECONDS=900']) expect(file).toContain(line);
  });
});
