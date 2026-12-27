/**
 * @file    plt01-005-status-and-repeat.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-IN-02
 * @status  pseudo
 * @since   2026-12-27
 *
 * In plain words: the security tests of the story "Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow".
 * Placeholders first (red, "not built"); they become real when the cards are built. Results go to
 * docs/releases/R2/sprints/S03/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-005 security tests', () => {
  /**
   * @tc TC-PLT01-005-S01
   * @ac AC-US-PLT01-005-01
   * @owasp AC-SEC-PLT-20
   * Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged.
   */
  it('TC-PLT01-005-S01 placeholder', () => {
    notBuilt('005-BE-01, 005-BE-02, 005-BE-06');
  });

  /**
   * @tc TC-PLT01-005-S02
   * @ac AC-US-PLT01-005-02
   * @owasp AC-SEC-PLT-21
   * Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
   */
  it('TC-PLT01-005-S02 placeholder', () => {
    notBuilt('005-BE-03, 005-BE-04, 005-BE-05, 005-BE-07');
  });

  /**
   * @tc TC-PLT01-005-S03
   * @ac AC-US-PLT01-005-03
   * @owasp AC-SEC-PLT-23
   * Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them.
   */
  it('TC-PLT01-005-S03 placeholder', () => {
    notBuilt('005-IN-01, 005-IN-02');
  });
});
