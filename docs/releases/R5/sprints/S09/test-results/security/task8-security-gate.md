# Security gate, Task 8 (customer-idle-guard)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  14 passed (14) (log `jest/task8-customer-idle-guard.log`; red run before the code in `jest/task8-customer-idle-guard-red.log`) |
| Control check | A07 AC-SEC-CUS-21-01 and A04 AC-SEC-CUS-21-04: idle limit decided from the server clock and stored time, a failing settings or session store or a time-out refuses (403, FailClosedRunner), session ended with reason idle-timeout and audited; S01 and S03 pass; must be registered before SessionGuard |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
