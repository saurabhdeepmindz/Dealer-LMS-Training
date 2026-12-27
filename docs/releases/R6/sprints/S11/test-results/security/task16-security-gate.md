# Security gate, Task 16 (serial-counter-repository)

| Check | Result |
|---|---|
| Tests of the card | Test Files  2 passed (2); Tests  10 passed (10) (log `jest/task16-serial-counter-repository.log`; red run before the code in `jest/task16-serial-counter-repository-red.log`) |
| Control check | A04 AC-SEC-CUS-07-X-01 (S01): one statement adds one under the row lock of the unique key, so two certificates made at the same moment never get the same number (50 parallel calls give 50 numbers in the stand-in); every value is a binding; the tenant is a binding of its own argument |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
