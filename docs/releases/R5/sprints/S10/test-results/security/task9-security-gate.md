# Security gate, Task 9 (progress-save-controller)

| Check | Result |
|---|---|
| Tests of the card | Test Files  1 passed (1); Tests  16 passed (16) (log `jest/task9-progress-save-controller.log`; red run before the code in `jest/task9-progress-save-controller-red.log`) |
| Control check | A01 AC-SEC-CUS-02-X-01 and A04 AC-SEC-CUS-02-X-04: a call without a valid session is refused (401, 403 with a refusal entry), the same Idempotency-Key sent twice replays the first answer with no second effect; S01 and S04 pass; the route is signed-in only (not on the public list) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
