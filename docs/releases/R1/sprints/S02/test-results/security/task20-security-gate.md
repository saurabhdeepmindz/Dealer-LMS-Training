# Security gate, Task 20 (OutsideCallFailedException)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task20-outside-call-failed.log`) |
| Control check | standard body with fixed code and text; status 502, 504 or 503 by reason; provider text, address, key never in the body; cause and reason kept for the log |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
