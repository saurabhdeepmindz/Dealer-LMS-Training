# Security gate, Task 2 (SecurityConfig)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  32 passed (32) (vitest exit 0; log `jest/task2-security-config.log`) |
| Control check | no number or flag in the code (the spec scans the file); missing -> ConfigInvalidException naming the setting for all 18 settings; bad value, bad flag, contradicting durations refused; value never echoed |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
