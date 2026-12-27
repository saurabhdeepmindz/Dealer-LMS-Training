# Security gate, Task 12 (profile-service)

| Check | Result |
|---|---|
| Tests of the card | Tests  4 passed (4) (log `jest/task12-profile-service.log`; red run before the code in `jest/task12-profile-service-red.log`); whole front-end suite: Test Files  18 passed (18), Tests  150 passed (150) |
| Control check | supporting card; only en and hi are sent; the customer comes from the cookie, never from a field |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
