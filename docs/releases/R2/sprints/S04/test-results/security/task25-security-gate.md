# Security gate, Task 25 (file-store)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task25-file-store.log`) |
| Control check | nothing stored unless FileChecker accepts it; stored under tenant/id outside the web path; the row holds no bytes and no name; no file without its row; another tenant gets the missing-file answer; a changed file is refused (409) and recorded without name or bytes; @owasp A08 AC-SEC-PLT-49 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (7 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
