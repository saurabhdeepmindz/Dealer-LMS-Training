# Security gate, Task 24 (vehicle-model-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 14 passed (14) (log `jest/task24-vehicle-model-controller.log`; red run before the code in `jest/task24-vehicle-model-controller-red.log`) |
| Whole back-end suite | Test Files 3 failed | 404 passed (407); Tests 3031 passed (3031) (log `jest/task24-vehicle-model-controller-full.log`) |
| Control check | 14 tests P01-P06, S03, C05 pass over HTTP with the real guards, pipe, catalogue and transformer; whole backend suite: 3 known no-suite files only |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
