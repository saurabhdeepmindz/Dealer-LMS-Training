# Security gate, Task 14 (entry-controller)

| Check | Result |
|---|---|
| Unit and security tests of the card | 14 passed (14) (vitest exit 0; log `jest/task14-entry-controller.log`; red run before the code in `jest/task14-entry-controller-red.log`) |
| Control check | A01 AC-SEC-CUS-01-01: the entry is on the written public list; every other customer route is 401 without a valid token; limit per address; header set |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
