# Security gate, Task 7 (password-policy)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  11 passed (11) (vitest exit 0; log `jest/task7-password-policy.log`; red run before the code in `jest/task7-password-policy-red.log`) |
| Control check | a common or breached password is refused with the rule stated (S04 unit part); a recent one is refused (S02 unit part); the rule text never holds the password; numbers come from the settings; @owasp A07 AC-SEC-PLT-44 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (12 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
