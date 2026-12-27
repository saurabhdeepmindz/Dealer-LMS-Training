# Security gate, Task 25 (progress-transformer)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  4 passed (4) (log `jest/task25-progress-transformer.log`; red run before the code in `jest/task25-progress-transformer-red.log`) |
| Control check | A02 AC-SEC-CUS-02-X-05 (S04): fields rebuilt one by one, no personal or secret field out, ResponseMapper on the top level; no-store asserted on the route in Task 26 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
