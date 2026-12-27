# Security gate, Task 5 (retention-policy)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  6 passed (6) (log `jest/task5-retention-policy.log`; red run before the code in `jest/task5-retention-policy-red.log`) |
| Control check | supporting card; the cut-off comes only from the tenant's own setting (never across tenants) and a bad value is refused so it can never remove everything |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
