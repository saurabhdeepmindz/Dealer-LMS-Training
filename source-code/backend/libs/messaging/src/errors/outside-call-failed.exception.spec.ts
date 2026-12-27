/**
 * @file    outside-call-failed.exception.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-07
 * @tc      TC-PLT01-016-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a failed outside call is answered with the standard failure body and a fixed text; the provider,
 * its address and its message never reach the caller; the cause is kept for the log only.
 */
import { BaseException } from '@libs/common';
import { describe, expect, it } from 'vitest';
import { OutsideCallFailedException } from './outside-call-failed.exception.js';

describe('OutsideCallFailedException', () => {
  /**
   * @tc TC-PLT01-016-S02
   * @ac AC-US-PLT01-016-02
   * @owasp A10 AC-SEC-PLT-61
   * Given a slow or failing outside system, when the server calls it, then the failure is handled and no internal
   * detail is returned.
   */
  it('TC-PLT01-016-S02 gives the fixed standard body whatever the provider said', () => {
    const cause = new Error('connect ECONNREFUSED 10.1.2.3:443 at https://api.provider.example/send key=abc123');
    const e = new OutsideCallFailedException('failed', cause);
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(502);
    expect(e.toBody('req-12345678')).toEqual({
      code: 'OUTSIDE_CALL_FAILED',
      message: 'The outside service could not be used right now. Try again later.',
      requestId: 'req-12345678',
      fields: [],
    });
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/ECONNREFUSED|10\.1\.2\.3|provider|abc123/);
    expect(e.cause).toBe(cause);
  });

  it.each([
    ['failed', 502],
    ['timeout', 504],
    ['circuit_open', 503],
    ['busy', 503],
  ] as const)('TC-PLT01-016-S02 answers the reason %s with status %i and the same body', (reason, status) => {
    const e = new OutsideCallFailedException(reason);
    expect(e.status).toBe(status);
    expect(e.reason).toBe(reason);
    expect(e.toBody('r').message).toBe('The outside service could not be used right now. Try again later.');
    expect(JSON.stringify(e.toBody('r'))).not.toContain(reason);
  });

  it('keeps no cause when none is given', () => {
    expect(new OutsideCallFailedException('busy').cause).toBeUndefined();
  });
});
