# Security gate, Task 16 (no-raw-html)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  7 passed (7) (vitest exit 0; log `jest/task16-no-raw-html.log`) |
| Control check | five ways of putting raw markup on a page are lint errors (dangerouslySetInnerHTML, innerHTML, outerHTML, insertAdjacentHTML, document.write); the existing code holds none; @owasp A03 AC-SEC-PLT-15 in the config block |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (1 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
