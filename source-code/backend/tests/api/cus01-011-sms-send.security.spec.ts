/**
 * @file    cus01-011-sms-send.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-01
 * @tc      TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03
 * @status  placeholder
 * @since   2026-12-27
 *
 * In plain words: one placeholder per security test of the story. Each fails with "not built" until the closing card of the story
 * makes it real.
 */
import { describe, it } from 'vitest';

const notBuilt = (): never => {
  throw new Error('not built');
};

describe('US-CUS01-011 security tests (placeholders)', () => {
  it('TC-CUS01-011-S01 (AC-SEC-CUS-02-06): the provider call times out, is retried within the limit and shows no provider detail to the customer', notBuilt);
  it('TC-CUS01-011-S02 (AC-SEC-CUS-01-X-01): connector settings and keys are held in the secret service and never in the repository, logs or responses', notBuilt);
  it('TC-CUS01-011-S03 (AC-SEC-CUS-01-X-04): if a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent', notBuilt);
});
