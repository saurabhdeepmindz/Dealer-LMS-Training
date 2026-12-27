# Security gate, Task 19 (notice-not-found-exception)

| Check | Result |
|---|---|
| Unit and security tests of the card | 3 passed (3) (vitest exit 0; log `jest/task19-notice-not-found-exception.log`; red run before the code in `jest/task19-notice-not-found-exception-red.log`) |
| Control check | A01: standard 404 with a fixed text, no tenant or notice detail |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
