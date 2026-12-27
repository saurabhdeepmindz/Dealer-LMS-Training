# Security gate, Task 14 (alarms)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  5 passed (5) (vitest exit 0; log `jest/task14-alarms.log`) |
| Control check | metric filter matches the emitter marker (spec imports SECURITY_EVENT_MARKER, one source) in the one log group; alarm on Sum greater than a threshold variable (default 10 in 300 s, validated >= 1), missing data not breaching, action is the alert topic. terraform validate/plan NOT run (no Terraform binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
