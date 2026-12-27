# Security gate, Task 11 (entry-service)

| Check | Result |
|---|---|
| Tests of the card | Tests  7 passed (7) (log `jest/task11-entry-service.log`; red run before the code in `jest/task11-entry-service-red.log`); whole front-end suite: Test Files  17 passed (17), Tests  146 passed (146) |
| Control check | supporting card; the answer is checked and the look and dealer name are cleaned before any screen shows them |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
