# Security gate, Task 17 (language-switch)

| Check | Result |
|---|---|
| Tests of the card | Tests  5 passed (5) (log `jest/task17-language-switch.log`; red run before the code in `jest/task17-language-switch-red.log`); whole front-end suite: Test Files  23 passed (23), Tests  183 passed (183) |
| Control check | supporting card; only en and hi can be chosen |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (22 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
