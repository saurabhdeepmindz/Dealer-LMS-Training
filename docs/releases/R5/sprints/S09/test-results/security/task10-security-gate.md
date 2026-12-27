# Security gate, Task 10 (customer-idle-sweep)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  11 passed (11) (log `jest/task10-customer-idle-sweep.log`; red run before the code in `jest/task10-customer-idle-sweep-red.log`) |
| Control check | A07 AC-SEC-CUS-21-02: ended only through SessionEnd.end (revoked, off the active list, audit entry with the reason), a later request wins, one failure never stops the others; S02 passes |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
