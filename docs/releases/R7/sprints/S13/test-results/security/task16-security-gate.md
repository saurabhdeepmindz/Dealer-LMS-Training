# Security gate, Task 16 (stage-progress-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 27 passed (27) (log `jest/task16-stage-progress-service.log`; red run before the code in `jest/task16-stage-progress-service-red.log`) |
| Whole back-end suite | Test Files 3 failed | 396 passed (399); Tests 2959 passed (2959) (log `jest/task16-stage-progress-service-full.log`) |
| Control check | 27 tests J01-J12 and S02 pass; whole backend suite run: 2959 tests pass, the only failed files are the 3 known api pseudo-code files without a suite (Tasks 25 to 27) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
