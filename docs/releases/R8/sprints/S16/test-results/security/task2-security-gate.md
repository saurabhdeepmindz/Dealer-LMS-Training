# Security gate, Task 2 (programme-vehicle-text)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 7 passed (7) (log `jest/task2-programme-vehicle-text.log`; red run before the code in `jest/task2-programme-vehicle-text-red.log`) |
| Whole front-end suite | Test Files 99 passed (99); Tests 1077 passed (1077) (log `jest/task2-programme-vehicle-text-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
