# Security gate, Task 81 (sms-send-job)

| Check | Result |
|---|---|
| Unit and security tests of the card | 16 passed (16) (vitest exit 0; log `jest/task81-sms-send-job.log`; red run before the code in `jest/task81-sms-send-job-red.log`) |
| Control check | A04 A05 A10: failures are neutral and retried, the code is withdrawn and an alarm raised after the last try, no key or provider text anywhere, the dispatcher gives the handler its tenant |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: ['backend/tests/api/cus01-011-sms-send.security.spec.ts'] |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
