/**
 * @file    settings-missing.exception.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-12
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the signal that a tenant has no assistant settings: a standard failure with a fixed safe message and no personal data.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { SettingsMissingException } from './settings-missing.exception.js';

describe('SettingsMissingException', () => {
  it('is a BaseException with the code SETTINGS_MISSING', () => {
    const e = new SettingsMissingException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([500, 'SETTINGS_MISSING']);
  });

  it('has a fixed body and keeps the reason out of it', () => {
    const e = new SettingsMissingException('tenant t-9 has no row');
    expect(e.toBody('req-12345678')).toEqual({ code: 'SETTINGS_MISSING', message: SettingsMissingException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(e.cause).toBe('tenant t-9 has no row');
    expect(JSON.stringify(e.toBody('r'))).not.toContain('t-9');
  });
});
