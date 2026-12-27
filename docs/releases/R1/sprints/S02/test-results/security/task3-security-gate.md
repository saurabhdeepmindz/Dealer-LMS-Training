# Security gate, Task 3 (EnvSchema)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  49 passed (49) (vitest exit 0; log `jest/task3-env-schema.log`) |
| Control check | no value in the code (spec scans for addresses and passwords); each environment gets its own settings; example file holds placeholders only and parses; missing or bad setting names the setting, never the value |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
