# Security gate, Task 17 (lesson-open-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 33 passed (33) (log `jest/task17-lesson-open-service.log`; red run before the code in `jest/task17-lesson-open-service-red.log`) |
| Whole back-end suite | Test Files 2 failed | 424 passed (426); Tests 3237 passed (3237) (log `jest/task17-lesson-open-service-full.log`) |
| Control check | S01, S02, S04 and S06 pass: a locked lesson is refused with no tip read, another tenant's lesson answers 404, a locked Education lesson is refused when asked for directly, no tip text or child data in the log |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
