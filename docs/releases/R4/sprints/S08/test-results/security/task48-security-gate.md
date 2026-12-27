# Security gate, Task 48 (auth-feature-door)

| Check | Result |
|---|---|
| Tests of the card | Tests  3 passed (3) (log `jest/task48-auth-feature-door.log`; red run before the code in `jest/task48-auth-feature-door-red.log`); whole front-end suite: Test Files  50 passed (50), Tests  546 passed (546) |
| Control check | supporting card; the door keeps the inside of the feature private |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (4 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
