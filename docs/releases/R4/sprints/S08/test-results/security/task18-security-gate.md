# Security gate, Task 18 (customer-header)

| Check | Result |
|---|---|
| Tests of the card | Tests  6 passed (6) (log `jest/task18-customer-header.log`; red run before the code in `jest/task18-customer-header-red.log`); whole front-end suite: Test Files  24 passed (24), Tests  189 passed (189) |
| Control check | supporting card; the logo is an image address, the names are plain text |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (21 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
