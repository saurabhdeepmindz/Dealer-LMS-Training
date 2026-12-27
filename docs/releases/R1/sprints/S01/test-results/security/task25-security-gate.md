# Security gate, Task 25 (RateLimitedException)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  5 passed (5) (vitest exit 0; log `jest/task25-rate-limited-exception.log`) |
| Control check | 429 standard body with fixed text, limit headers, no rule name or caller key (same answer for any account) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
