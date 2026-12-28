# Security gate, Task 13 (tip-actions)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 8 passed (8) (log `jest/task13-tip-actions.log`; red run before the code in `jest/task13-tip-actions-red.log`) |
| Whole front-end suite | Test Files 110 passed (110); Tests 1159 passed (1159) (log `jest/task13-tip-actions-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | A04 AC-SEC-CUS-06-05: TC-CUS03-009-S03 passes (5 S tests of the guard and the buttons); @owasp A04 AC-SEC-CUS-06-05 is in the class block |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
