/**
 * @file    plt01-004-files-and-signatures.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-10
 * @status  placeholder
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Platform checks every uploaded file, keeps it safe and detects a changed
 * file or a changed signature". They are placeholders that fail with "not built" until the cards of the story are built; the
 * closing card makes them real. Results go to docs/releases/R2/sprints/S04/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-004 security tests', () => {
  /** @tc TC-PLT01-004-S01 @ac AC-US-PLT01-004-01 @owasp AC-SEC-PLT-16
   * Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. */
  it('TC-PLT01-004-S01 placeholder', () => notBuilt('004-BE-01, 004-BE-02, 004-BE-03, 004-BE-04, 004-BE-08, 004-BE-09'));

  /** @tc TC-PLT01-004-S02 @ac AC-US-PLT01-004-02 @owasp AC-SEC-PLT-49
   * Given a stored file, when it is read, then its checksum is checked and a changed file is refused. */
  it('TC-PLT01-004-S02 placeholder', () => notBuilt('004-BE-04, 004-BE-05, 004-BE-10'));

  /** @tc TC-PLT01-004-S03 @ac AC-US-PLT01-004-03 @owasp AC-SEC-PLT-51
   * Given a signed document, when it is changed after signing, then the signature check fails. */
  it('TC-PLT01-004-S03 placeholder', () => notBuilt('004-BE-06, 004-BE-07'));
});
