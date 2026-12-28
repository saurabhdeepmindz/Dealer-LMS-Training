# Security gate, Task 4 (vehicle-model-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 6 passed (6) (log `jest/task4-vehicle-model-service.log`; red run before the code in `jest/task4-vehicle-model-service-red.log`) |
| Whole front-end suite | Test Files 101 passed (101); Tests 1092 passed (1092) (log `jest/task4-vehicle-model-service-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only (the client keeps only id, name and covered flag and checks the page size and search before the call) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
