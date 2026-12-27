# Security gate, Task 2 (sign-in-attempt-state-model)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task2-sign-in-attempt-state-model.log`; red run before the code in `jest/task2-sign-in-attempt-state-model-red.log`) |
| Control check | a count that is not a whole number from 0, a missing tenant or account and a bad date are refused; the lock ends exactly at the stated moment; no password or secret is held |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (22 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
