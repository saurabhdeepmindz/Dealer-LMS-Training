# Security gate, Task 20 (guide-card-slot-ux-spec)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 9 passed (9) (log `jest/task20-guide-card-slot-ux-spec.log`; red run before the code in `jest/task20-guide-card-slot-ux-spec-red.log`) |
| Whole front-end suite | Test Files 97 passed (97); Tests 1063 passed (1063) (log `jest/task20-guide-card-slot-ux-spec-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 0 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | no control on this card; supporting tests only |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
