# Security gate, Task 20 (education-tip-ux-spec)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 10 passed (10) (log jest/task20-education-tip-ux-spec.log; red run before the code in jest/task20-education-tip-ux-spec-red.log) (log `jest/task20-education-tip-ux-spec.log`; red run before the code in `jest/task20-education-tip-ux-spec-red.log`) |
| Whole front-end suite | Test Files 117 passed (117); Tests 1292 passed (1292) (log `jest/task20-education-tip-ux-spec-full.log`) |
| Type check (front end `tsc --noEmit`) | 0 error(s) outside the skeletons of cards not yet built (0 in 0 skeleton file(s) that still say pseudo) |
| Structure check (`lint:structure`) | back end: PASS; front end: PASS |
| `npm audit --omit=dev` | front end: found 0 vulnerabilities; back end: found 0 vulnerabilities |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Status tag | the pseudo-code status is built in every code file of the card |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; test values are fake) |
| Control check | none of its own (a UX walk): it fails on the fake world when a red point has no name, the note cannot be closed, the picker state, general tips with points, a button, a class or the Hindi text are taken away |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
