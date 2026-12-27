# Security gate, Task 7 (programme-source-fakes)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  5 passed (5) (log `jest/task7-programme-source-fakes.log`; red run before the code in `jest/task7-programme-source-fakes-red.log`) |
| Control check | the stand-in keeps tenants apart and hands out copies |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
