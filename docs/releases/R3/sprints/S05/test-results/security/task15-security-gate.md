# Security gate, Task 15 (common-password-file)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  10 passed (10) (vitest exit 0; log `jest/task15-common-password-file.log`; red run before the code in `jest/task15-common-password-file-red.log`) |
| Control check | the five S tests pass through the built classes; the common-password file is read by BreachedPasswordList; no real person's password in the list |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
