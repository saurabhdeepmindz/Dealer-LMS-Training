# Security gate, Task 5 (session-read-transformer)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  5 passed (5) (log `jest/task5-session-read-transformer.log`; red run before the code in `jest/task5-session-read-transformer-red.log`) |
| Control check | A02 AC-SEC-CUS-20-04: only the contract fields leave through ResponseMapper.map, no mobile number in any spelling, a malformed result refused; S03 passes (the no-store header is asserted on the real route in Task 12) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (back end `tsc --noEmit`) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
