# Security gate, Task 15 (alert-channels)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  5 passed (5) (vitest exit 0; log `jest/task15-alert-channels.log`) |
| Control check | one alert topic (KMS encrypted) with exactly two subscriptions, e-mail and https; the owner contact is a validated variable and the web hook a sensitive variable, no address or URL in the file (contact is open point TBD-PLT01-03). terraform validate/plan NOT run (no Terraform binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
