# Security gate, Task 42 (consent-page)

| Check | Result |
|---|---|
| Tests of the card | Tests  47 passed (47) (log `jest/task42-consent-page.log`; red run before the code in `jest/task42-consent-page-red.log`); whole front-end suite: Test Files  48 passed (48), Tests  507 passed (507) |
| Control check | consent text from the server shown as plain text through OutputEncoder |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (5 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
