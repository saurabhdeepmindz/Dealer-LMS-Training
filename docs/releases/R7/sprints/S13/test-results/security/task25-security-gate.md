# Security gate, Task 25 (stage-lock-api)

| Check | Result |
|---|---|
| Tests of the card | Test Files 2 passed (2); Tests 39 passed (39) (log `jest/task25-stage-lock-api.log`; red run before the code in `jest/task25-stage-lock-api-red.log`) |
| Whole back-end suite | Test Files 2 failed | 405 passed (407); Tests 3053 passed (3053) (log `jest/task25-stage-lock-api-full.log`) |
| Control check | P01-P12, S01-S04 of story 002 pass over HTTP; whole backend suite: 3053 tests pass, the only failed files are the 2 known api files still without a suite (Tasks 26, 27) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
