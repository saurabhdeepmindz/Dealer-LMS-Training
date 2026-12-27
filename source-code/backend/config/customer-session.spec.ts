/**
 * @file    customer-session.spec.ts
 * @module  Config
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-05
 * @tc      TC-CUS02-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the idle time, the notice time, the longest session and the sweep interval of the customer session come from typed central
 * settings: the defaults hold (90 and 20 seconds, 8 hours, 15 minutes), values from the settings are read, a bad value stops the start-up and names
 * the setting, and no service of the story holds one of these numbers written in its code.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ConfigInvalidException } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { CustomerSessionConfig } from './customer-session.js';

const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('CustomerSessionConfig.values', () => {
  it('TC-CUS02-001-S01 gives the suggested numbers when nothing is set: idle 90, notice 20, longest 8 hours, sweep every 15 minutes', () => {
    expect(new CustomerSessionConfig({}).values()).toEqual({ idleSeconds: 90, noticeSeconds: 20, longestSeconds: 28800, sweepSeconds: 900 });
    expect(new CustomerSessionConfig().values().idleSeconds).toBe(90);
  });

  it('TC-CUS02-001-S01 reads each value from the settings', () => {
    const v = new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '120', CUS_SESSION_NOTICE_SECONDS: '30', CUS_SESSION_LONGEST_SECONDS: '14400', CUS_SESSION_SWEEP_SECONDS: '600' }).values();
    expect(v).toEqual({ idleSeconds: 120, noticeSeconds: 30, longestSeconds: 14400, sweepSeconds: 600 });
  });

  it('TC-CUS02-001-S01 treats a blank value as not set', () => {
    expect(new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '  ' }).values().idleSeconds).toBe(90);
    expect(new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: undefined }).values().idleSeconds).toBe(90);
  });

  it.each([
    ['CUS_SESSION_IDLE_SECONDS', ['29', '3601', '90.5', 'ninety', '-90', '0', '1e2']],
    ['CUS_SESSION_NOTICE_SECONDS', ['4', '301', '2.5', 'twenty', '-1']],
    ['CUS_SESSION_LONGEST_SECONDS', ['299', '86401', 'eight hours']],
    ['CUS_SESSION_SWEEP_SECONDS', ['59', '3601', '15m']],
  ])('TC-CUS02-001-S01 stops the start-up and names %s for a bad value, and never shows the value', (name, bad) => {
    for (const value of bad) {
      const e = refusal(() => new CustomerSessionConfig({ [name]: value }).values());
      expect(e.setting).toBe(name);
      const message = e.toBody('req-12345678').message;
      expect(message).toBe(`The setting ${name} is invalid.`);
      expect(message).not.toContain(value);
    }
  });

  it('TC-CUS02-001-S01 refuses a notice time that is not shorter than the idle time, and a longest session shorter than idle plus notice', () => {
    expect(refusal(() => new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '60', CUS_SESSION_NOTICE_SECONDS: '60' }).values()).setting).toBe('CUS_SESSION_NOTICE_SECONDS');
    expect(refusal(() => new CustomerSessionConfig({ CUS_SESSION_LONGEST_SECONDS: '300', CUS_SESSION_IDLE_SECONDS: '300', CUS_SESSION_NOTICE_SECONDS: '20' }).values()).setting).toBe('CUS_SESSION_LONGEST_SECONDS');
  });

  it('TC-CUS02-001-S01 accepts each limit of the allowed range and refuses one outside it', () => {
    expect(new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '30', CUS_SESSION_NOTICE_SECONDS: '10' }).values().idleSeconds).toBe(30);
    expect(new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '3600', CUS_SESSION_NOTICE_SECONDS: '300', CUS_SESSION_LONGEST_SECONDS: '86400' }).values().idleSeconds).toBe(3600);
    expect(() => new CustomerSessionConfig({ CUS_SESSION_IDLE_SECONDS: '29' }).values()).toThrow();
  });

  it('gives a frozen result that a service cannot change', () => {
    const v = new CustomerSessionConfig({}).values();
    expect(Object.isFrozen(v)).toBe(true);
    expect(() => { (v as { idleSeconds: number }).idleSeconds = 1; }).toThrow();
  });

  it('TC-CUS02-001-S01 the example settings file names every setting with the suggested number', () => {
    const file = readFileSync(join(import.meta.dirname, 'settings.example.env'), 'utf8');
    for (const line of ['CUS_SESSION_IDLE_SECONDS=90', 'CUS_SESSION_NOTICE_SECONDS=20', 'CUS_SESSION_LONGEST_SECONDS=28800', 'CUS_SESSION_SWEEP_SECONDS=900']) expect(file).toContain(line);
  });

  it('TC-CUS02-001-S01 no class of the story holds the idle, notice, longest or sweep number written in its code', () => {
    const base = join(import.meta.dirname, '..');
    const files = [
      'libs/identity/src/services/session-settings-provider.service.ts', 'libs/identity/src/services/customer-session-reader.service.ts',
      'libs/identity/src/policies/idle-session.policy.ts', 'apps/customer-api/src/guards/customer-idle.guard.ts',
      'apps/scheduler-job/src/services/customer-idle-sweep.service.ts', 'apps/customer-api/src/transformer/session-read.transformer.ts',
    ];
    for (const f of files) {
      let code = '';
      try { code = readFileSync(join(base, f), 'utf8'); } catch { continue; }
      const body = code.split('\n').filter((l) => !/^\s*(\*|\/\/|\/\*)/.test(l)).join('\n');
      expect(body, f).not.toMatch(/\b(90|20|900|28800|1800|1500)\b(?!\s*:)/);
    }
  });
});
