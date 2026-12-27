# Security gate, Task 17 (tenant-not-ready-exception)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  4 passed (4) (vitest exit 0; log `jest/task17-tenant-not-ready-exception.log`; red run before the code in `jest/task17-tenant-not-ready-exception-red.log`) |
| Control check | standard error body, fixed message, no name, number or code value; the cause stays out of the body |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
