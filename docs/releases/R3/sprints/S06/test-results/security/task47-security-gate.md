# Security gate, Task 47 (registration-controller)

| Check | Result |
|---|---|
| Unit and security tests of the card | 17 passed (17) (vitest exit 0; log `jest/task47-registration-controller.log`; red run before the code in `jest/task47-registration-controller-red.log`) |
| Control check | A04 AC-SEC-CUS-02-04: a double tap or retry with the same Idempotency-Key returns the first answer and makes no second registration; limit per address; the dealer and tenant only from the signed token |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
