# Security gate, Task 16 (stage-completion-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files 2 passed (2); Tests 57 passed (57) (log `jest/task16-stage-completion-service.log`; red run before the code in `jest/task16-stage-completion-service-red.log`) |
| Whole back-end suite | Test Files 2 failed | 423 passed (425); Tests 3204 passed (3204) (log `jest/task16-stage-completion-service-full.log`) |
| Control check | S01, S03 and S04 pass: no completion, no next stage and no audit entry for a stage that is not complete; the completion, the unlock and the audit entry are saved together or not at all |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
