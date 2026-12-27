# Security gate, Task 1 (lesson-reader-port)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  3 passed (3) (log `jest/task1-lesson-reader-port.log`; red run before the code in `jest/task1-lesson-reader-port-red.log`) |
| Control check | supporting card; no control of its own: the answer of the owner epic is checked by isLessonView (an extra field or a bad shape is refused) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
