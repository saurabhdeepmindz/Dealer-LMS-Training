# Security gate, Task 21 (SemgrepOutsideCallRules and the three S tests of US-PLT01-016)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  8 passed (8) (vitest exit 0; log `jest/task21-semgrep-rules.log`) |
| Control check | two rules (no direct outside call outside the client; destination must be a fixed name) with the OWASP tag; the same check run by hand on the source finds nothing; Semgrep itself NOT run (L-38); the three S tests are real and green |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
