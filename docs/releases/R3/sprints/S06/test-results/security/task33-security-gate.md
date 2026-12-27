# Security gate, Task 33 (registration-customer-migration)

| Check | Result |
|---|---|
| Unit and security tests of the card | 6 passed (6) (vitest exit 0; log `jest/task33-registration-customer-migration.log`; red run before the code in `jest/task33-registration-customer-migration-red.log`) |
| Control check | A02: name and number only as encrypted text with a keyed hash for lookup; one customer per tenant and number; one open registration per tenant and number; tenant policy on both tables |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (3 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
