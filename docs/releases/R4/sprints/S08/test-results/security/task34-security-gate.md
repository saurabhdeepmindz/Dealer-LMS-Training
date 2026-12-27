# Security gate, Task 34 (otp-boxes)

| Check | Result |
|---|---|
| Tests of the card | Tests  21 passed (21) (log `jest/task34-otp-boxes.log`; red run before the code in `jest/task34-otp-boxes-red.log`); whole front-end suite: Test Files  40 passed (40), Tests  354 passed (354) |
| Control check | supporting card; only digits are taken in, no value is shown as markup |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (12 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
