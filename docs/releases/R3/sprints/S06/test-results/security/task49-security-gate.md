# Security gate, Task 49 (one-time-code-config)

| Check | Result |
|---|---|
| Unit and security tests of the card | 12 passed (12) (vitest exit 0; log `jest/task49-one-time-code-config.log`; red run before the code in `jest/task49-one-time-code-config-red.log`) |
| Control check | A05: code life, tries, wait, requests per hour and lock time come from typed central settings with suggested defaults; a bad value stops the start-up and names the setting |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
