# Security gate, Task 15 (guide-card-slot)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 17 passed (17) (log `jest/task15-guide-card-slot.log`; red run before the code in `jest/task15-guide-card-slot-red.log`) |
| Whole front-end suite | Test Files 92 passed (92); Tests 993 passed (993) (log `jest/task15-guide-card-slot-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 5 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
