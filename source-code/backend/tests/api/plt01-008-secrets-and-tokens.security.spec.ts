/**
 * @file    plt01-008-secrets-and-tokens.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-IN-01
 * @status  pseudo
 * @since   2026-12-27
 *
 * In plain words: the security tests of the story "Platform stores secrets as salted hashes and makes every token from a secure random source".
 * Placeholders first (red, "not built"); they become real when the cards are built. Results go to
 * docs/releases/R2/sprints/S03/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-008 security tests', () => {
  /**
   * @tc TC-PLT01-008-S01
   * @ac AC-US-PLT01-008-01
   * @owasp AC-SEC-PLT-08
   * Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
   */
  it('TC-PLT01-008-S01 placeholder', () => {
    notBuilt('008-BE-02, 008-BE-03, 008-BE-04, 008-BE-05, 008-BE-06, 008-BE-07, 008-BE-08, 008-BE-09');
  });

  /**
   * @tc TC-PLT01-008-S02
   * @ac AC-US-PLT01-008-02
   * @owasp AC-SEC-PLT-12
   * Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule.
   */
  it('TC-PLT01-008-S02 placeholder', () => {
    notBuilt('008-BE-01, 008-BE-03, 008-IN-01');
  });
});
