# Security gate, Task 3 (entry-not-found-exception)

| Check | Result |
|---|---|
| Unit and security tests of the card | 3 passed (3) (vitest exit 0; log `jest/task3-entry-not-found-exception.log`; red run before the code in `jest/task3-entry-not-found-exception-red.log`) |
| Control check | A01: the refusal is the standard 404 with a fixed text; no tenant, dealer or token value in the answer |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
