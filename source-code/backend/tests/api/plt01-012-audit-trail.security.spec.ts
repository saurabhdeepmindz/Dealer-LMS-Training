/**
 * @file    plt01-012-audit-trail.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-10
 * @status  pseudo
 * @since   2026-12-27
 *
 * In plain words: the security tests of the story "Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change".
 * Placeholders first (red, "not built"); they become real when the cards are built. Results go to
 * docs/releases/R2/sprints/S03/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-012 security tests', () => {
  /**
   * @tc TC-PLT01-012-S01
   * @ac AC-US-PLT01-012-01
   * @owasp AC-SEC-PLT-50
   * Given the audit log, when a past entry is changed or removed, then the change is detected.
   */
  it('TC-PLT01-012-S01 placeholder', () => {
    notBuilt('012-BE-04, 012-BE-05, 012-BE-07, 012-BE-09, 012-BE-10');
  });

  /**
   * @tc TC-PLT01-012-S02
   * @ac AC-US-PLT01-012-02
   * @owasp AC-SEC-PLT-55
   * Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
   */
  it('TC-PLT01-012-S02 placeholder', () => {
    notBuilt('012-BE-01, 012-BE-02, 012-BE-03, 012-BE-06, 012-BE-07, 012-BE-08, 012-BE-10');
  });
});
