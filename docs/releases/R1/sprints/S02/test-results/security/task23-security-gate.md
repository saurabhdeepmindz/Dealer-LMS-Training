# Security gate, Task 23 (SecretScanRules)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task23-gitleaks.log`) |
| Control check | default rules extended with three project rules (address with password, secret assignment, private key block) each run on planted and clean text; allow list only build folders and placeholder hosts; gitleaks program NOT run (no binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
