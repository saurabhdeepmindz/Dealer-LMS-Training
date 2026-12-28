# Security gate, Task 19 (lesson-tip-ux-spec)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 12 passed (12) (log jest/task19-lesson-tip-ux-spec.log; red run before the code in jest/task19-lesson-tip-ux-spec-red.log) (log `jest/task19-lesson-tip-ux-spec.log`; red run before the code in `jest/task19-lesson-tip-ux-spec-red.log`) |
| Whole front-end suite | Test Files 116 passed (116); Tests 1282 passed (1282) (log `jest/task19-lesson-tip-ux-spec-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 0 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | none of its own (a UX walk): it fails on the fake world when the labels, the arrow, a button, a class or the Hindi text are taken away (9 such tests) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
