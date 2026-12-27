# Security gate, Task 3 (certificate-model)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  6 passed (6) (log `jest/task3-certificate-model.log`; red run before the code in `jest/task3-certificate-model-red.log`) |
| Control check | A01 AC-SEC-CUS-07-X-06: the record is read through BaseModel.forTenant (the tenant condition is added, tested); no column for a mobile number or a session value (a column outside the table is refused) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
