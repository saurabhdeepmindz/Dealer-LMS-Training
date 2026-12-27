# Security gate, Task 27 (record-platform-action)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task27-record-platform-action.log`; red run before the code in `jest/task27-record-platform-action-red.log`) |
| Control check | A09 control: an administrator action on an environment, a deployment or a tenant creation is recorded with who, what, when and from where; audit write failure refuses the action |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
