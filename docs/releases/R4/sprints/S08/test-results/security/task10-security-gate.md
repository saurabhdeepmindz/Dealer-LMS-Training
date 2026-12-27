# Security gate, Task 10 (tenant-provider)

| Check | Result |
|---|---|
| Tests of the card | Tests  12 passed (12) (log `jest/task10-tenant-provider.log`; red run before the code in `jest/task10-tenant-provider-red.log`); whole front-end suite: Test Files  16 passed (16), Tests  139 passed (139) |
| Control check | supporting card, no security criterion; the look is cleaned (control characters, unsafe logo address, unknown fields) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (27 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
