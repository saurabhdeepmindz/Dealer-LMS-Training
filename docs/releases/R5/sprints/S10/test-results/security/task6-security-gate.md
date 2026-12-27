# Security gate, Task 6 (progress-save-service)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  19 passed (19) (log `jest/task6-progress-save-service.log`; red run before the code in `jest/task6-progress-save-service-red.log`) |
| Control check | A01 AC-SEC-CUS-02-X-02 and A02 AC-SEC-CUS-02-X-05: tenant and customer come from the verified session (input fields ignored), the lesson is looked up inside the tenant (404 otherwise), the row is held per tenant and customer in the progress table, which sits in storage encrypted at rest (key service with rotation, checked in the infra file); S02 and S05 pass |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
