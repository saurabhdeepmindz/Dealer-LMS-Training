/**
 * @file    connector-not-configured.exception.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ConnectorNotConfiguredException is a standard refusal with status 503 and code CONNECTOR_NOT_CONFIGURED; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ConnectorNotConfiguredException } from './connector-not-configured.exception.js';

describe('ConnectorNotConfiguredException', () => {
  it('is a BaseException refusal with status 503 and code CONNECTOR_NOT_CONFIGURED', () => {
    const e = new ConnectorNotConfiguredException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(503);
    expect(e.code).toBe('CONNECTOR_NOT_CONFIGURED');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new ConnectorNotConfiguredException().toBody('req-12345678')).toEqual({ code: 'CONNECTOR_NOT_CONFIGURED', message: ConnectorNotConfiguredException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(ConnectorNotConfiguredException.MESSAGE).toBe('Text messages are not available now. Try again later.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new ConnectorNotConfiguredException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
