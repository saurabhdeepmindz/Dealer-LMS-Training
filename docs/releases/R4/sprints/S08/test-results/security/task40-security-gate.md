# Security gate, Task 40 (welcome-page)

| Check | Result |
|---|---|
| Tests of the card | Tests  29 passed (29) (log `jest/task40-welcome-page.log`; red run before the code in `jest/task40-welcome-page-red.log`); whole front-end suite: Test Files  46 passed (46), Tests  433 passed (433) |
| Control check | dealer token, language and server names shown as plain text through OutputEncoder; addresses encoded |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (7 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
