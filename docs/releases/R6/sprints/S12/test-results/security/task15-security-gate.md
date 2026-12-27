# Security gate, Task 15 (programme-transformer)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  5 passed (5) (log `jest/task15-programme-transformer.log`; red run before the code in `jest/task15-programme-transformer-red.log`) |
| Control check | only the contract fields leave; the cached programme holds no customer state (S06) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
