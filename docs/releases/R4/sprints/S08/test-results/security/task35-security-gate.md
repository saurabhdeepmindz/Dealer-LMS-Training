# Security gate, Task 35 (resend-link)

| Check | Result |
|---|---|
| Tests of the card | Tests  20 passed (20) (log `jest/task35-resend-link.log`; red run before the code in `jest/task35-resend-link-red.log`); whole front-end suite: Test Files  41 passed (41), Tests  365 passed (365) |
| Control check | supporting card; the wait text is fixed text, no server text shown |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (11 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
