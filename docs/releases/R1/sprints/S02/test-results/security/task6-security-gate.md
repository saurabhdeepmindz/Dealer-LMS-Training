# Security gate, Task 6 (SecureBootstrap)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  14 passed (14) (vitest exit 0; log `jest/task6-secure-bootstrap.log`) |
| Control check | plain GET/HEAD redirected 308 to the configured https address, other plain methods refused 426 with the standard body, oversized announced body refused 413, global pieces in the fixed order, docs never mounted in production; local is the only exception |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
