# Security gate, Task 17 (lesson-tip-page-education)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 29 passed (29) (log jest/task17-lesson-tip-page-education.log; red run before the code in jest/task17-lesson-tip-page-education-red.log) (log `jest/task17-lesson-tip-page-education.log`; red run before the code in `jest/task17-lesson-tip-page-education-red.log`) |
| Whole front-end suite | Test Files 114 passed (114); Tests 1265 passed (1265) (log `jest/task17-lesson-tip-page-education-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (2 in 1 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | A01 AC-SEC-CUS-07-05: TC-CUS03-010-S03 passes (a locked Education lesson read is refused, the home link is shown and no tip, picture or model is drawn); @owasp A01 AC-SEC-CUS-07-05 is in the class block of the pseudo-code |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
