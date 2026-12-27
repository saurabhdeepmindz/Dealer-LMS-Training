# Security gate, Task 7 (certificate-not-found)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  4 passed (4) (log `jest/task7-certificate-not-found.log`; red run before the code in `jest/task7-certificate-not-found-red.log`) |
| Control check | A01 AC-SEC-CUS-16-01 (S01): the refusal is the standard 404 with a fixed message, the same for another customer's id, another tenant's id and a made-up id; the reason stays in the log only |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
