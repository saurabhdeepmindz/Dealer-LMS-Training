# Security gate, Task 3 (programme-home-text)

| Check | Result |
|---|---|
| Tests of the card | Test Files 3 passed (3); Tests 24 passed (24) (log `jest/task3-programme-home-text.log`; red run before the code in `jest/task3-programme-home-text-red.log`) |
| Whole front-end suite | Test Files 80 passed (80); Tests 871 passed (871) (log `jest/task3-programme-home-text-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 17 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
