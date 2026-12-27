# Security gate, Task 31 (sign-in-service)

| Check | Result |
|---|---|
| Tests of the card | Tests  10 passed (10) (log `jest/task31-sign-in-service.log`; red run before the code in `jest/task31-sign-in-service-red.log`); whole front-end suite: Test Files  37 passed (37), Tests  316 passed (316) |
| Control check | supporting card; the code is checked with CodeSchema before it is sent; error text is never shown |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (15 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
