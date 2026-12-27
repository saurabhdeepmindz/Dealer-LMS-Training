/**
 * @file    plt01-001-access-and-tenancy.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-18
 * @status  pseudo
 * @since   2026-12-27
 *
 * In plain words: the security tests of the story "Platform refuses callers without the right, and keeps every tenant's records apart".
 * Placeholders first (red, "not built"); they become real when the cards are built. Results go to
 * docs/releases/R2/sprints/S03/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-001 security tests', () => {
  /**
   * @tc TC-PLT01-001-S01
   * @ac AC-US-PLT01-001-01
   * @owasp AC-SEC-PLT-01
   * Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list.
   */
  it('TC-PLT01-001-S01 placeholder', () => {
    notBuilt('001-BE-01, 001-BE-02, 001-BE-03, 001-BE-15, 001-BE-16');
  });

  /**
   * @tc TC-PLT01-001-S02
   * @ac AC-US-PLT01-001-02
   * @owasp AC-SEC-PLT-02
   * Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed.
   */
  it('TC-PLT01-001-S02 placeholder', () => {
    notBuilt('001-BE-08, 001-BE-09, 001-BE-10, 001-BE-11, 001-BE-12, 001-BE-18');
  });

  /**
   * @tc TC-PLT01-001-S03
   * @ac AC-US-PLT01-001-03
   * @owasp AC-SEC-PLT-03
   * Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.
   */
  it('TC-PLT01-001-S03 placeholder', () => {
    notBuilt('001-BE-01, 001-BE-04, 001-BE-06, 001-BE-13, 001-BE-14, 001-BE-17');
  });

  /**
   * @tc TC-PLT01-001-S04
   * @ac AC-US-PLT01-001-04
   * @owasp AC-SEC-PLT-04
   * Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged.
   */
  it('TC-PLT01-001-S04 placeholder', () => {
    notBuilt('001-BE-05');
  });

  /**
   * @tc TC-PLT01-001-S05
   * @ac AC-US-PLT01-001-05
   * @owasp AC-SEC-PLT-05
   * Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when.
   */
  it('TC-PLT01-001-S05 placeholder', () => {
    notBuilt('001-BE-04, 001-BE-07');
  });
});
