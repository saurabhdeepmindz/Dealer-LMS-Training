# Security gate, Task 28 (agree-check)

| Check | Result |
|---|---|
| Tests of the card | Tests  7 passed (7) (log `jest/task28-agree-check.log`; red run before the code in `jest/task28-agree-check-red.log`); whole front-end suite: Test Files  34 passed (34), Tests  273 passed (273) |
| Control check | supporting card; text from the fixed text tables, the link address is set by the screen |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (15 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
