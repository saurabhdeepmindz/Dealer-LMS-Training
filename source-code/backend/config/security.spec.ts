/**
 * @file    security.spec.ts
 * @module  Config
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-01
 * @tc      TC-PLT01-014-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every security duration, threshold and cookie flag is read from the settings of the
 * environment; a missing or bad one refuses the start and names the setting; nothing is written in code.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ConfigInvalidException } from '@libs/core';
import { describe, expect, it } from 'vitest';
import { SecurityConfig } from './security.js';
import type { SettingsSource } from './security.js';

/** The suggested numbers of the baseline (section 7), used here as test input only. */
export const SECURITY_EXAMPLE: Record<string, string> = {
  SEC_LOCKOUT_MAX_FAILURES: '5',
  SEC_LOCKOUT_WINDOW_SECONDS: '900',
  SEC_LOCKOUT_LOCK_SECONDS: '900',
  SEC_ACCESS_TOKEN_SECONDS: '900',
  SEC_SESSION_IDLE_SECONDS: '90',
  SEC_SESSION_IDLE_NOTICE_SECONDS: '20',
  SEC_SESSION_ABSOLUTE_SECONDS: '28800',
  SEC_COOKIE_SECURE: 'true',
  SEC_COOKIE_HTTP_ONLY: 'true',
  SEC_COOKIE_SAME_SITE: 'strict',
  SEC_MAX_BODY_BYTES: '1048576',
  SEC_MAX_PAGE_SIZE: '100',
  SEC_RATE_LIMIT: '60',
  SEC_RATE_WINDOW_SECONDS: '60',
  SEC_RETRY_MAX_ATTEMPTS: '3',
  SEC_RETRY_BASE_DELAY_MS: '200',
  SEC_RETRY_MAX_DELAY_MS: '5000',
  SEC_CALL_TIMEOUT_MS: '5000',
  SEC_BREAKER_FAILURES: '5',
  SEC_BREAKER_OPEN_SECONDS: '30',
  SEC_CALL_MAX_CONCURRENT: '10',
};

const without = (name: string): SettingsSource => {
  const copy: Record<string, string | undefined> = { ...SECURITY_EXAMPLE };
  delete copy[name];
  return copy;
};
const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('SecurityConfig', () => {
  /**
   * @tc TC-PLT01-014-S06
   * @ac AC-US-PLT01-014-06
   * @owasp A05 AC-SEC-PLT-33
   * Given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed
   * central configuration, never from a number or flag written in the code.
   */
  it('TC-PLT01-014-S06 gives every group typed, from the settings', () => {
    const c = new SecurityConfig(SECURITY_EXAMPLE);
    expect(c.lockout()).toEqual({ maxFailures: 5, windowSeconds: 900, lockSeconds: 900 });
    expect(c.session()).toEqual({ accessTokenSeconds: 900, idleSeconds: 90, idleNoticeSeconds: 20, absoluteSeconds: 28800 });
    expect(c.cookie()).toEqual({ secure: true, httpOnly: true, sameSite: 'strict' });
    expect(c.limits()).toEqual({ maxBodyBytes: 1048576, maxPageSize: 100, rateLimit: 60, rateWindowSeconds: 60 });
    expect(c.retry()).toEqual({
      maxAttempts: 3, baseDelayMs: 200, maxDelayMs: 5000, timeoutMs: 5000, breakerFailures: 5, breakerOpenSeconds: 30, maxConcurrent: 10,
    });
  });

  it('TC-PLT01-014-S06 follows the settings: another value in gives another value out', () => {
    const c = new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_LOCKOUT_MAX_FAILURES: '7', SEC_COOKIE_SAME_SITE: 'lax' });
    expect(c.lockout().maxFailures).toBe(7);
    expect(c.cookie().sameSite).toBe('lax');
  });

  it.each(Object.keys(SECURITY_EXAMPLE))('TC-PLT01-014-S06 refuses to start when %s is missing, and names it', (name) => {
    const e = refusal(() => {
      const c = new SecurityConfig(without(name));
      c.lockout(); c.session(); c.cookie(); c.limits(); c.retry();
    });
    expect(e).toBeInstanceOf(ConfigInvalidException);
    expect(e.setting).toBe(name);
    expect(e.toBody('req-12345678').message).toBe(`The setting ${name} is missing.`);
  });

  it.each(['abc', '', '0', '-5', '1.5', '1e3', ' 5', '99999999999999999999'])('refuses the value %j of a whole-number setting as invalid', (v) => {
    const e = refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_LOCKOUT_MAX_FAILURES: v }).lockout());
    expect(e.setting).toBe('SEC_LOCKOUT_MAX_FAILURES');
    expect(e.toBody('r').message).toContain(v === '' ? 'missing' : 'invalid');
    expect(JSON.stringify(e.toBody('r'))).not.toContain(v.trim() === '' ? '\u0000' : `"${v}"`);
  });

  it('refuses a cookie flag that is not exactly true or false, and a bad same-site word', () => {
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_COOKIE_SECURE: 'yes' }).cookie()).setting).toBe('SEC_COOKIE_SECURE');
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_COOKIE_HTTP_ONLY: '1' }).cookie()).setting).toBe('SEC_COOKIE_HTTP_ONLY');
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_COOKIE_SAME_SITE: 'none-ish' }).cookie()).setting).toBe('SEC_COOKIE_SAME_SITE');
  });

  it('refuses durations that contradict each other (notice not below idle, idle not below absolute, base delay above the largest)', () => {
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_SESSION_IDLE_NOTICE_SECONDS: '90' }).session()).setting).toBe('SEC_SESSION_IDLE_NOTICE_SECONDS');
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_SESSION_ABSOLUTE_SECONDS: '60' }).session()).setting).toBe('SEC_SESSION_ABSOLUTE_SECONDS');
    expect(refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_RETRY_BASE_DELAY_MS: '9000' }).retry()).setting).toBe('SEC_RETRY_BASE_DELAY_MS');
  });

  it('never echoes the value of a bad setting', () => {
    const e = refusal(() => new SecurityConfig({ ...SECURITY_EXAMPLE, SEC_MAX_PAGE_SIZE: 'hunter2-secret' }).limits());
    expect(JSON.stringify(e.toBody('r'))).not.toContain('hunter2');
    expect(e.message).not.toContain('hunter2');
  });

  it('holds no baseline number as a default in the code: the file has no 900, 28800, 1048576 or 200', () => {
    const text = readFileSync(join(import.meta.dirname, 'security.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const n of ['900', '28800', '1048576', '5000', '200']) expect(text).not.toMatch(new RegExp(`\\b${n}\\b`));
  });
});
