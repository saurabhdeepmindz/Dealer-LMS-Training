# Security gate, Task 19 (certificate-store-adapter)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  7 passed (7) (log `jest/task19-certificate-store-adapter.log`; red run before the code in `jest/task19-certificate-store-adapter-red.log`) |
| Control check | A01: every read goes through the repository with the tenant first; the rows hold no mobile number and no signed code; A04: a revoke follows the table of steps (issued to revoked only; a second revoke or a lost race is the standard 409 error); another tenant's id is the standard not-found error |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
