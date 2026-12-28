# Security gate, Task 8 (assessment-settings-reader)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  7 passed (7) (log `jest/task8-assessment-settings-reader.log`; red run before the code in `jest/task8-assessment-settings-reader-red.log`) |
| Control check | no control on this card; supporting tests only (the tenant is a parameter of the verified session, never read from a request) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; every value in a query is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
