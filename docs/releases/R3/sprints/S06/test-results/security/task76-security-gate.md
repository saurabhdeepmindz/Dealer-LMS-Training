# Security gate, Task 76 (one-time-code-controller)

| Check | Result |
|---|---|
| Unit and security tests of the card | 14 passed (14) (vitest exit 0; log `jest/task76-one-time-code-controller.log`; red run before the code in `jest/task76-one-time-code-controller-red.log`) |
| Control check | A07 AC-SEC-CUS-02-02: one request per wait period and five an hour, the same refusal for any number, a double tap sends one message; the code reaches the outbox only encrypted |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
