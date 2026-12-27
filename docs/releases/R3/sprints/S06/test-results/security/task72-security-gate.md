# Security gate, Task 72 (connector-not-configured)

| Check | Result |
|---|---|
| Unit and security tests of the card | 3 passed (3) (vitest exit 0; log `jest/task72-connector-not-configured.log`; red run before the code in `jest/task72-connector-not-configured-red.log`) |
| Control check | A05: fixed message, no provider or tenant setting in the body |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
