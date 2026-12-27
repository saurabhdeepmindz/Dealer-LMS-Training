# Security gate, Task 13 (account-locked-exception)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  3 passed (3) (vitest exit 0; log `jest/task13-account-locked-exception.log`; red run before the code in `jest/task13-account-locked-exception-red.log`) |
| Control check | standard error body, status 423; fixed message with no account, time or internal detail |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (2 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
