# Security gate, Task 26 (CheckFailedException)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  15 passed (15) (vitest exit 0; log `jest/task26-check-failed-exception.log`) |
| Control check | 403 standard body with fixed text that names no check; cause kept out of the body; FailClosedRunner.runOrThrow throws it for every refusal |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
