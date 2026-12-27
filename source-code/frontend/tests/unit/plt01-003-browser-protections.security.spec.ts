/**
 * @file    plt01-003-browser-protections.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-BE-02
 * @status  placeholder
 * @since   2026-12-27
 *
 * In plain words: the four security tests of the story "Platform shows text as text and sends the project's browser protections
 * with every response". They are placeholders that fail with "not built" until the cards of the story are built; the closing card
 * makes them real. Run with `npm run test:unit` in the front end. Results go to docs/releases/R2/sprints/S04/test-results/security/.
 */
const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT01-003 security tests', () => {
  /** @tc TC-PLT01-003-S01 @ac AC-US-PLT01-003-01 @owasp AC-SEC-PLT-15
   * Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. */
  it('TC-PLT01-003-S01 placeholder', () => notBuilt('003-FE-01, 003-FE-02'));

  /** @tc TC-PLT01-003-S02 @ac AC-US-PLT01-003-02 @owasp AC-SEC-PLT-27
   * Given any response, when its headers are read, then the project's header set is present. */
  it('TC-PLT01-003-S02 placeholder', () => notBuilt('003-FE-03, 003-FE-04, 003-BE-02'));

  /** @tc TC-PLT01-003-S03 @ac AC-US-PLT01-003-03 @owasp AC-SEC-PLT-28
   * Given a request from an origin that is not on the allow-list, when it is made, then it is refused. */
  it('TC-PLT01-003-S03 placeholder', () => notBuilt('003-FE-04, 003-BE-01'));

  /** @tc TC-PLT01-003-S04 @ac AC-US-PLT01-003-04 @owasp AC-SEC-PLT-52
   * Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. */
  it('TC-PLT01-003-S04 placeholder', () => notBuilt('003-FE-05, 003-FE-06'));
});
