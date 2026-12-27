# Security gate, Task 11 (second-step-check)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  11 passed (11) (vitest exit 0; log `jest/task11-second-step-check.log`; red run before the code in `jest/task11-second-step-check-red.log`) |
| Control check | second proof for the most privileged roles, waiver only with a recorded reason (S05 unit part); code checked with node:crypto in constant time, no package added; @owasp A07 AC-SEC-PLT-45 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (4 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
