# Security gate, Task 3 (auth-text-en)

| Check | Result |
|---|---|
| Tests of the card | Tests  3 passed (3) (log `jest/task3-auth-text-en.log`; red run before the code in `jest/task3-auth-text-en-red.log`); whole front-end suite: Test Files  10 passed (10), Tests  82 passed (82) |
| Control check | supporting card, no security criterion; texts are fixed strings |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
