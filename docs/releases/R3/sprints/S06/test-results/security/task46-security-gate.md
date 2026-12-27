# Security gate, Task 46 (tenancy-probe-customer)

| Check | Result |
|---|---|
| Unit and security tests of the card | 8 passed (8) (vitest exit 0; log `jest/task46-tenancy-probe-customer.log`; red run before the code in `jest/task46-tenancy-probe-customer-red.log`) |
| Control check | A01: a test that fails when the tenant filter of a customer table is removed; as tenant B no row of tenant A is read or changed and no error text names tenant A |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check flags: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
