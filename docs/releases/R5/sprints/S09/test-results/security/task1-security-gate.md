# Security gate, Task 1 (customer-session-config)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  12 passed (12) (log `jest/task1-customer-session-config.log`; red run before the code in `jest/task1-customer-session-config-red.log`) |
| Control check | typed settings with the suggested defaults; a bad value or a cross-rule breach stops the start-up naming the setting, never the value; S01 passes and @owasp A05 AC-SEC-CUS-21-03 is in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
