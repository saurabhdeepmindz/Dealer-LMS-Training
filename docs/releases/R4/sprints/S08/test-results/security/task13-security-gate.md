# Security gate, Task 13 (use-entry)

| Check | Result |
|---|---|
| Tests of the card | Tests  8 passed (8) (log `jest/task13-use-entry.log`; red run before the code in `jest/task13-use-entry-red.log`); whole front-end suite: Test Files  19 passed (19), Tests  158 passed (158) |
| Control check | supporting card; an altered or missing QR link gives the unavailable state, the server text is not shown |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (26 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
