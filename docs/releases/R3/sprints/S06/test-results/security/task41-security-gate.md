# Security gate, Task 41 (registration-repository)

| Check | Result |
|---|---|
| Unit and security tests of the card | 10 passed (10) (vitest exit 0; log `jest/task41-registration-repository.log`; red run before the code in `jest/task41-registration-repository-red.log`) |
| Control check | A01: the tenant filter is always the first condition; no query text is built from input; one open registration per tenant and number |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
