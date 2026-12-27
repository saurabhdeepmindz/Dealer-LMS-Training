/**
 * @file    cus01-004-one-time-code.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-01
 * @tc      TC-CUS01-004-S01, TC-CUS01-004-S02, TC-CUS01-004-S03, TC-CUS01-004-S04, TC-CUS01-004-S05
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

describe('US-CUS01-004 security tests (placeholders)', () => {
  it('TC-CUS01-004-S01 (AC-SEC-CUS-02-02): a code request reveals no more than the screen\'s own states and repeated requests are limited', notBuilt);
  it('TC-CUS01-004-S02 (AC-SEC-CUS-04-01): the code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body', notBuilt);
  it('TC-CUS01-004-S03 (AC-SEC-CUS-04-02): code requests over the limit are refused with the standard error that does not say whether the number has an account', notBuilt);
  it('TC-CUS01-004-S04 (AC-SEC-CUS-01-X-02): code life, tries, wait and requests per hour come from typed central configuration', notBuilt);
  it('TC-CUS01-004-S05 (AC-SEC-CUS-01-X-03): a threat note lists code guessing, number harvesting and text message pumping with the control for each', notBuilt);
});
