# Security gate, Task 21 (vehicle-model-query-dto)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 6 passed (6) (log `jest/task21-vehicle-model-query-dto.log`; red run before the code in `jest/task21-vehicle-model-query-dto-red.log`) |
| Control check | supporting card: limit 1-100, cursor, search up to 50, other fields refused |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
