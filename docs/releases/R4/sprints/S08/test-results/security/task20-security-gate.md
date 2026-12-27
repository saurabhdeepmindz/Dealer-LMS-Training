# Security gate, Task 20 (dealer-line)

| Check | Result |
|---|---|
| Tests of the card | Tests  6 passed (6) (log `jest/task20-dealer-line.log`; red run before the code in `jest/task20-dealer-line-red.log`); whole front-end suite: Test Files  26 passed (26), Tests  200 passed (200) |
| Control check | supporting card; the dealer name goes through OutputEncoder; no input, so the dealer cannot be changed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (19 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
