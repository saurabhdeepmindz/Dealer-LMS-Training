# Security gate, Task 16 (lesson-tip-page)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 54 passed (54) (log jest/task16-lesson-tip-page.log; red run before the code in jest/task16-lesson-tip-page-red.log) (log `jest/task16-lesson-tip-page.log`; red run before the code in `jest/task16-lesson-tip-page-red.log`) |
| Whole front-end suite | Test Files 113 passed (113); Tests 1236 passed (1236) (log `jest/task16-lesson-tip-page-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | A03 AC-SEC-CUS-06-04: TC-CUS03-009-S02 passes (markup and script in heading, text, stage name and picture text are shown as text); @owasp A03 AC-SEC-CUS-06-04 is in the class block |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
