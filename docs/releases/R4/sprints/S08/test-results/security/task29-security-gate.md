# Security gate, Task 29 (session-store)

| Check | Result |
|---|---|
| Tests of the card | Tests  9 passed (9) (log `jest/task29-session-store.log`; red run before the code in `jest/task29-session-store-red.log`); whole front-end suite: Test Files  35 passed (35), Tests  282 passed (282) |
| Control check | supporting card; no token is ever stored; late-call test included |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (15 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
