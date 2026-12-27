# Security gate, Task 3 (later-wins-policy)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  9 passed (9) (log `jest/task3-later-wins-policy.log`; red run before the code in `jest/task3-later-wins-policy-red.log`) |
| Control check | supporting card; the rule that a done lesson never goes back and the later save wins is held here and tested at its limits (S02 and S05 of the story are in the service card) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
