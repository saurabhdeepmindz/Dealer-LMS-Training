# Security gate, Task 4 (lockout-policy)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  11 passed (11) (vitest exit 0; log `jest/task4-lockout-policy.log`; red run before the code in `jest/task4-lockout-policy-red.log`) |
| Control check | limit and time come from the settings, never from the class; the lock is set exactly at the limit and ends at the stated moment; an administrator can unlock and the audit line names who; lock and unlock are audited; @owasp A07 AC-SEC-PLT-39 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (16 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
