# Security gate, Task 24 (ImageIgnoreRules)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  23 passed (23) (vitest exit 0; log `jest/task24-dockerignore.log`) |
| Control check | settings files, keys, .npmrc, version history, scanner settings, build folders, test results, logs, docs never enter an image; no ! line brings anything back; application files stay in; docker not run |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
