# Security gate, Task 26 (use-request-code)

| Check | Result |
|---|---|
| Tests of the card | Tests  8 passed (8) (log `jest/task26-use-request-code.log`; red run before the code in `jest/task26-use-request-code-red.log`); whole front-end suite: Test Files  32 passed (32), Tests  260 passed (260) |
| Control check | supporting card; server text is never shown, only the fixed state |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (17 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
