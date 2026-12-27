# Security gate, Task 13 (log-store)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  7 passed (7) (vitest exit 0; log `jest/task13-log-store.log`) |
| Control check | settings read from the file by the spec: one log group, retention variable default 90 with a validation of at least 90, KMS key, allow only CreateLogStream and PutLogEvents on the group, explicit deny of delete, retention, key and policy changes, no wildcard action or resource. terraform validate/plan NOT run (no Terraform binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
