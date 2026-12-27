# Security gate, Task 27 (vehicle-model-api)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 11 passed (11) (log `jest/task27-vehicle-model-api.log`; red run before the code in `jest/task27-vehicle-model-api-red.log`) |
| Whole back-end suite | Test Files 407 passed (407); Tests 3079 passed (3079) (log `jest/task27-vehicle-model-api-full.log`) |
| Control check | P01-P06, S01-S03, C05 of story 005 pass over HTTP (five repeat runs green); whole backend suite: all files pass |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
