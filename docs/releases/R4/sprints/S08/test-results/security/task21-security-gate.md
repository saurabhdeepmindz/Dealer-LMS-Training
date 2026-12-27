# Security gate, Task 21 (registration-draft-store)

| Check | Result |
|---|---|
| Tests of the card | Tests  10 passed (10) (log `jest/task21-registration-draft-store.log`; red run before the code in `jest/task21-registration-draft-store-red.log`); whole front-end suite: Test Files  27 passed (27), Tests  210 passed (210) |
| Control check | supporting card; the draft is kept in tab storage only (never in storage that outlives the tab), unknown fields are dropped |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (19 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
