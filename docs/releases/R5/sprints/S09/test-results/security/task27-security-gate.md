# Security gate, Task 27 (tenancy-probe-progress)

| Check | Result |
|---|---|
| Tests of the card | Test Files  3 passed (3); Tests  25 passed (25) (log `jest/task27-tenancy-probe-progress.log`; red run before the code in `jest/task27-tenancy-probe-progress-red.log`) |
| Control check | Tenancy probe extended with the progress table: read and write across tenants find nothing; the probe fails and names the table when the tenant filter is removed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
