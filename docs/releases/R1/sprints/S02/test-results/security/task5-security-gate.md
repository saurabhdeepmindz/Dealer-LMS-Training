# Security gate, Task 5 (StartupCheck)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  23 passed (23) (vitest exit 0; log `jest/task5-startup-check.log`) |
| Control check | refuses a missing or bad setting and names it; in production refuses docs or debug on, default or empty database credential, plain cache or public address, insecure cookie; message never carries the value |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
