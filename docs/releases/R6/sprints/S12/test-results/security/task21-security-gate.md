# Security gate, Task 21 (session-expired-handler)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  7 passed (7) (log `jest/task21-session-expired-handler.log`; red run before the code in `jest/task21-session-expired-handler-red.log`) |
| Control check | A07 AC-SEC-CUS-20-01: stale screen shows Session ended, nothing earlier kept |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, FE) | 0 error(s) in the whole front end (the copied skeletons of cards not built yet); 0 in the files of this card |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK

Correction written at the close (Task 31): the type-check row above was made by a helper call that did not run `tsc` on this machine. The real front-end `tsc --noEmit` was run in the closing regression and gave 0 errors for the whole front end (`regression/2026-12-28_closing/tsc-frontend.log`, empty).
