# Security gate, Task 18 (lesson-tip-route)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 5 passed (5) (log jest/task18-lesson-tip-route.log; red run before the code in jest/task18-lesson-tip-route-red.log) (log `jest/task18-lesson-tip-route.log`; red run before the code in `jest/task18-lesson-tip-route-red.log`) |
| Whole front-end suite | Test Files 115 passed (115); Tests 1270 passed (1270) (log `jest/task18-lesson-tip-route-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 0 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | A01 AC-SEC-CUS-06-01: TC-CUS03-009-S01 passes (403 and 404 give the home link, no title, no picture, no tip text and no explanation of the refusal); @owasp A01 AC-SEC-CUS-06-01 is in the class block |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
