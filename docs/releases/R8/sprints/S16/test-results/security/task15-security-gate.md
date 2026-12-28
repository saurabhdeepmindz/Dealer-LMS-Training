# Security gate, Task 15 (vehicle-picker)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 14 passed (14) (log `jest/task15-vehicle-picker.log`; red run before the code in `jest/task15-vehicle-picker-red.log`) |
| Whole front-end suite | Test Files 112 passed (112); Tests 1182 passed (1182) (log `jest/task15-vehicle-picker-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | A03 AC-SEC-CUS-07-01: TC-CUS03-010-S01 passes (5 S tests: a refused model keeps the earlier choice, any failure keeps it, the message is the fixed text, only reads are sent, no field to type an id); @owasp A03 AC-SEC-CUS-07-01 is in the class block |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
