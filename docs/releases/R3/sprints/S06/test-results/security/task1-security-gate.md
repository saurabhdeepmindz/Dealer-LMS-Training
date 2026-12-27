# Security gate, Task 1 (placeholders)

| Check | Result |
|---|---|
| Unit and security tests of the card | placeholders fail with "not built" (red, as intended): 3 ⎯⎯⎯⎯⎯⎯⎯ (log `security/task1-placeholders-red.log`) |
| Control check | placeholders only: three S tests written from the criteria, all red |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
