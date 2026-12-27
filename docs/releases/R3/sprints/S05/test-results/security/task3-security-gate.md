# Security gate, Task 3 (sign-in-attempt-state-repository)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  11 passed (11) (vitest exit 0; log `jest/task3-sign-in-attempt-state-repository.log`; red run before the code in `jest/task3-sign-in-attempt-state-repository-red.log`) |
| Control check | the count is one atomic statement with bindings only and a tenant filter; the lock is set exactly at the limit; no secret held |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (19 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
