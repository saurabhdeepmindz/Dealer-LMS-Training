# Security gate, Task 16 (progress-model)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 failed (1); Tests  1 failed | 5 passed (6) (log `jest/task16-progress-model.log`; red run before the code in `jest/task16-progress-model-red.log`) |
| Control check | Model refuses unknown columns (no mobile, name, score); tenant scoping via BaseModel.forTenant; encryption at rest is storage level (noted) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
