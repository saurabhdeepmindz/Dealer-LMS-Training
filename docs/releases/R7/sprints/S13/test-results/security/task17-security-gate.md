# Security gate, Task 17 (lesson-progress-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files 2 passed (2); Tests 36 passed (36) (log `jest/task17-lesson-progress-service.log`; red run before the code in `jest/task17-lesson-progress-service-red.log`) |
| Whole back-end suite | Test Files 3 failed | 397 passed (400); Tests 2976 passed (2976) (log `jest/task17-lesson-progress-service-full.log`) |
| Control check | 17 tests J01-J10, S02, S03 pass; Sprint 10 save tests unchanged and pass; whole backend suite: only the 3 known no-suite files fail |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
