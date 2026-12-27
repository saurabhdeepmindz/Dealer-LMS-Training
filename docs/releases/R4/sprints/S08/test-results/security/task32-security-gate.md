# Security gate, Task 32 (use-verify-code)

| Check | Result |
|---|---|
| Tests of the card | Tests  8 passed (8) (log `jest/task32-use-verify-code.log`; red run before the code in `jest/task32-use-verify-code-red.log`); whole front-end suite: Test Files  38 passed (38), Tests  324 passed (324) |
| Control check | supporting card; server text is not passed on |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (14 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
