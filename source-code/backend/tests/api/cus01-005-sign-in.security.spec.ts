/**
 * @file    cus01-005-sign-in.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-01
 * @tc      TC-CUS01-005-S01, TC-CUS01-005-S02, TC-CUS01-005-S03, TC-CUS01-005-S04, TC-CUS01-005-S05, TC-CUS01-005-S06, TC-CUS01-005-S07, TC-CUS01-005-S08, TC-CUS01-005-S09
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

describe('US-CUS01-005 security tests (placeholders)', () => {
  it('TC-CUS01-005-S01 (AC-SEC-CUS-04-03): a wrong, expired, used or locked code message reveals neither the correct code nor the account state', notBuilt);
  it('TC-CUS01-005-S02 (AC-SEC-CUS-04-04): cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works', notBuilt);
  it('TC-CUS01-005-S03 (AC-SEC-CUS-04-05): two verify calls with the same code at the same moment: only one succeeds and one session is issued', notBuilt);
  it('TC-CUS01-005-S04 (AC-SEC-CUS-04-06): an ended session (idle, longest time, exit) is revoked, removed from the active list and audited', notBuilt);
  it('TC-CUS01-005-S05 (AC-SEC-CUS-04-07): the verify response tells browsers and proxies not to store it', notBuilt);
  it('TC-CUS01-005-S06 (AC-SEC-CUS-04-08): a code that is not six digits is refused naming the field and nothing is checked', notBuilt);
  it('TC-CUS01-005-S07 (AC-SEC-CUS-04-09): every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert', notBuilt);
  it('TC-CUS01-005-S08 (AC-SEC-CUS-04-10): if the permission or token check fails inside the server the request is refused, never allowed', notBuilt);
  it('TC-CUS01-005-S09 (AC-SEC-CUS-04-11): a staff access token sent to a customer route is refused because the audiences differ', notBuilt);
});
