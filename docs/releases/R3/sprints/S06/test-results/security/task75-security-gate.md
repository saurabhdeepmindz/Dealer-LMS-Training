# Security gate, Task 75 (one-time-code-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | 10 passed (10) (vitest exit 0; log `jest/task75-one-time-code-service.log`; red run before the code in `jest/task75-one-time-code-service-red.log`) |
| Control check | A07: one request per wait period and a limited number an hour, the same refusal for any number; only the hash of the code is kept; the message is queued in the same transaction as the code |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
