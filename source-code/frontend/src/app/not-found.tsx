/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @status built
 * @story US-PLT01-003
 * @contract none
 * @hf none (no mock-up: the page for an address that does not exist)
 *
 * The page for an address that does not exist (DEF-PLT-017). In plain words: the page that Next.js ships for this styles itself
 * inside the page, which the security policy refuses; this one uses the style sheet of the application only.
 */
export default function NotFound() {
  return (
    <main className="cx-app">
      <div className="cx-body">
        <h1 className="cx-title">Page not found</h1>
        <p className="cx-sub">There is no page at this address.</p>
      </div>
    </main>
  );
}
