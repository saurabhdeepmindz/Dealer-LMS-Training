# Security gate, Task 12 (EnvironmentChecklist and the six S tests of US-PLT01-014)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  23 passed (23) (vitest exit 0; log `jest/task12-environment-checklist.log`) |
| Control check | repository scan finds committed env files, real addresses with passwords, production switch and secret values; production inspection refuses debug, docs, default credential, plain transport, insecure cookie; value never printed; the six S tests are real and green |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
