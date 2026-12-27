/**
 * @file    cus01-003-registration.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-01
 * @tc      TC-CUS01-003-S01, TC-CUS01-003-S02, TC-CUS01-003-S03, TC-CUS01-003-S04, TC-CUS01-003-S05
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

describe('US-CUS01-003 security tests (placeholders)', () => {
  it('TC-CUS01-003-S01 (AC-SEC-CUS-02-01): name or number with hostile strings is refused or stored as plain text; no query changes', notBuilt);
  it('TC-CUS01-003-S02 (AC-SEC-CUS-02-03): name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies', notBuilt);
  it('TC-CUS01-003-S03 (AC-SEC-CUS-02-04): a register call sent twice makes no second registration', notBuilt);
  it('TC-CUS01-003-S04 (AC-SEC-CUS-02-05): a register call without the signed dealer token, or with one of another tenant, is refused and written to the security log', notBuilt);
  it('TC-CUS01-003-S05 (AC-SEC-CUS-02-07): a registration writes an audit entry with the masked number, choices, time and result', notBuilt);
});
