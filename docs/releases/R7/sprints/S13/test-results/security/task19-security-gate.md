# Security gate, Task 19 (vehicle-model-source-fakes)

| Check | Result |
|---|---|
| Tests of the card | Test Files 2 passed (2); Tests 11 passed (11) (log `jest/task19-vehicle-model-source-fakes.log`; red run before the code in `jest/task19-vehicle-model-source-fakes-red.log`) |
| Control check | supporting card: the stand-in answers as the port says, seed and failNext work, tenants kept apart |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
