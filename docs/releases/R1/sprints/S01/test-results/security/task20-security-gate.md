# Security gate, Task 20 (RequestLimitsPolicy)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  13 passed (13) (vitest exit 0; log `jest/task20-request-limits-policy.log`) |
| Control check | page size above the maximum or not a positive whole number refused with the standard error (422, field pageSize), no limit or asked value in the text; bad configuration refused at start |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
