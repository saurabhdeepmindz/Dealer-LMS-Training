/**
 * @file    cus01-001-entry.security.spec.ts
 * @module  Tests
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-01
 * @tc      TC-CUS01-001-S01, TC-CUS01-001-S02, TC-CUS01-001-S03
 * @status  placeholder
 * @since   2026-12-27
 *
 * In plain words: one placeholder per security test of the welcome entry. Each fails with "not built" until the closing card of the
 * story (the entry controller) makes it real.
 */
import { describe, it } from 'vitest';

const notBuilt = (): never => {
  throw new Error('not built');
};

describe('US-CUS01-001 security tests (placeholders)', () => {
  it('TC-CUS01-001-S01 (AC-SEC-CUS-01-01): the entry is served without a session because it is on the written public-route list, and no other customer route opens without a valid token', notBuilt);
  it('TC-CUS01-001-S02 (AC-SEC-CUS-01-02): a dealer token changed by hand returns no tenant or dealer data and the standard error', notBuilt);
  it('TC-CUS01-001-S03 (AC-SEC-CUS-01-03): script text or line breaks in the dealer token or language are plain text and never reach a header', notBuilt);
});
