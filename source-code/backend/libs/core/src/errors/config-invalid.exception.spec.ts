/**
 * @file    config-invalid.exception.spec.ts
 * @module  Core
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-BE-06
 * @tc      TC-PLT01-014-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a start that is refused because a setting is missing or invalid answers with the
 * standard body, names the setting and never its value.
 */
import { BaseException } from '@libs/common';
import { describe, expect, it } from 'vitest';
import { ConfigInvalidException } from './config-invalid.exception.js';

describe('ConfigInvalidException', () => {
  /**
   * @tc TC-PLT01-014-S06
   * @ac AC-US-PLT01-014-06
   * @owasp A05 AC-SEC-PLT-33
   * Given a required setting that is missing, when the service starts, then it refuses and names the setting.
   */
  it('TC-PLT01-014-S06 names the missing setting in the standard body', () => {
    const e = new ConfigInvalidException('DATABASE_URL', 'missing');
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    expect(e.toBody('req-12345678')).toEqual({
      code: 'CONFIG_INVALID',
      message: 'The setting DATABASE_URL is missing.',
      requestId: 'req-12345678',
      fields: [{ field: 'DATABASE_URL', message: 'missing' }],
    });
    expect(e.setting).toBe('DATABASE_URL');
  });

  it('says "invalid" for a bad value and never carries the value or the cause', () => {
    const e = new ConfigInvalidException('SESSION_IDLE_SECONDS', 'invalid', new Error('value was hunter2'));
    expect(e.toBody('req-1').message).toBe('The setting SESSION_IDLE_SECONDS is invalid.');
    expect(JSON.stringify(e.toBody('req-1'))).not.toContain('hunter2');
    expect((e.cause as Error).message).toContain('hunter2');
  });

  it('refuses a setting name that is not a plain setting name, so text cannot be smuggled in', () => {
    const e = new ConfigInvalidException('x\nSELECT * FROM users', 'missing');
    expect(e.setting).toBe('UNKNOWN');
    expect(JSON.stringify(e.toBody('req-1'))).not.toContain('SELECT');
  });
});
