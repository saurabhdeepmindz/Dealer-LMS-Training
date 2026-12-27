# Security gate, Task 9 (reset-link-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task9-reset-link-service.log`; red run before the code in `jest/task9-reset-link-service-red.log`) |
| Control check | a reset link works once and expires (S02 unit part); a recent or policy-breaking password is refused through PasswordPolicy; the used mark, the new hash, the history and SessionEnd(password-reset) share one transaction; only hashes stored; @owasp A07 AC-SEC-PLT-40 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (7 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
