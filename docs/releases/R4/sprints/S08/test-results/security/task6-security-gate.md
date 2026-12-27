# Security gate, Task 6 (use-text)

| Check | Result |
|---|---|
| Tests of the card | Tests  7 passed (7) (log `jest/task6-use-text.log`; red run before the code in `jest/task6-use-text-red.log`); whole front-end suite: Test Files  12 passed (12), Tests  101 passed (101) |
| Control check | supporting card, no security criterion; placeholders are filled as plain text |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
