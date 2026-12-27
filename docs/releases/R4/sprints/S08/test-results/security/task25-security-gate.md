# Security gate, Task 25 (use-register)

| Check | Result |
|---|---|
| Tests of the card | Tests  6 passed (6) (log `jest/task25-use-register.log`; red run before the code in `jest/task25-use-register-red.log`); whole front-end suite: Test Files  31 passed (31), Tests  252 passed (252) |
| Control check | supporting card (the screen test TC-CUS01-008-S02 builds on it); a double tap sends one call |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (18 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
