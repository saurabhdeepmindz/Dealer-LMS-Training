# Security gate, Task 5 (language-store)

| Check | Result |
|---|---|
| Tests of the card | Tests  7 passed (7) (log `jest/task5-language-store.log`; red run before the code in `jest/task5-language-store-red.log`); whole front-end suite: Test Files  11 passed (11), Tests  94 passed (94) |
| Control check | supporting card, no security criterion; only en and hi are accepted |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
