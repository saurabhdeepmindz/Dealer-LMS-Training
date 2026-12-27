# Security gate, Task 37 (use-consent-notice)

| Check | Result |
|---|---|
| Tests of the card | Tests  19 passed (19) (log `jest/task37-use-consent-notice.log`; red run before the code in `jest/task37-use-consent-notice-red.log`); whole front-end suite: Test Files  43 passed (43), Tests  384 passed (384) |
| Control check | supporting card; no server text passed on for a failure |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (10 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
