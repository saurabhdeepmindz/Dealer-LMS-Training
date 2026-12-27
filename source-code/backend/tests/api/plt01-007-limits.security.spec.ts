/**
 * @file    plt01-007-limits.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-IN-01
 * @status  pseudo
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform limits oversized and too frequent
 * requests and refuses when a security check fails". Placeholders first (red, "not built"); they
 * become real when the classes are built. Results go to
 * docs/releases/R1/sprints/S01/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-007 security tests', () => {
  /**
   * @tc TC-PLT01-007-S01
   * @ac AC-US-PLT01-007-01
   * @owasp A04 AC-SEC-PLT-22 (size, page-size and rate limits)
   * Given a request beyond the stated size, page size or rate, when it is sent,
   * then it is refused or limited with the standard error.
   */
  it('TC-PLT01-007-S01 oversized and too frequent requests are limited', () => {
    notBuilt('ST-PLT01-007-BE-01, BE-02, BE-03, BE-05, BE-06, BE-07, IN-01');
  });

  /**
   * @tc TC-PLT01-007-S02
   * @ac AC-US-PLT01-007-02
   * @owasp A04 AC-SEC-PLT-24 (fail closed)
   * Given an error inside a security check, when the request is handled,
   * then it is refused with the standard error, never allowed.
   */
  it('TC-PLT01-007-S02 a failing security check refuses the request (fail closed)', () => {
    notBuilt('ST-PLT01-007-BE-04, BE-08');
  });
});
