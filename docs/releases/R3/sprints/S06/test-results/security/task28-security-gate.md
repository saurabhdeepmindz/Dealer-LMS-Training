# Security gate, Task 28 (consent-service)

| Check | Result |
|---|---|
| Unit and security tests of the card | 15 passed (15) (vitest exit 0; log `jest/task28-consent-service.log`; red run before the code in `jest/task28-consent-service-red.log`) |
| Control check | A01/A09: the customer comes from the token only (another customer's record is refused, nothing changes, the refusal is written); an audit entry for every given or withdrawn choice; tenant from the context |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
