# Security gate, Task 5 (use-lesson)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 8 passed (8) (log `jest/task5-use-lesson.log`; red run before the code in `jest/task5-use-lesson-red.log`) |
| Whole front-end suite | Test Files 102 passed (102); Tests 1100 passed (1100) (log `jest/task5-use-lesson-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only (a refused lesson gives no data to the page; a lost session goes to the session-expired handler; nothing is kept after the screen is left) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
