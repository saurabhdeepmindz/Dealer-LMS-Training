# Security gate, Task 4 (customer-session-reader)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  15 passed (15) (log `jest/task4-customer-session-reader.log`; red run before the code in `jest/task4-customer-session-reader-red.log`) |
| Control check | tenant from the platform context, session and customer from the verified token only; another customer's or tenant's session is not read; the mobile number is never read or returned |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
