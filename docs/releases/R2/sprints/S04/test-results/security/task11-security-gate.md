# Security gate, Task 11 (cors-allow-list)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  20 passed (20) (vitest exit 0; log `jest/task11-cors-allow-list.log`) |
| Control check | exact origins only (https, host, optional port; no star, no path); empty list refuses all; a missing or odd origin is refused; CORS options answer from the list |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (20 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
