# Security gate, Task 38 (consent-choices)

| Check | Result |
|---|---|
| Tests of the card | Tests  10 passed (10) (log `jest/task38-consent-choices.log`; red run before the code in `jest/task38-consent-choices-red.log`); whole front-end suite: Test Files  44 passed (44), Tests  394 passed (394) |
| Control check | server texts shown through the output encoder |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (9 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
