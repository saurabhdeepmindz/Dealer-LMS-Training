# Security gate, Task 26 (hmac-signer)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  19 passed (19) (vitest exit 0; log `jest/task26-hmac-signer.log`) |
| Control check | HMAC-SHA256 with a key of the key service (32 bytes at least); one changed byte, another key, an odd signature, a missing or weak key all give false, never a pass; constant-time compare; @owasp A08 AC-SEC-PLT-51 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (5 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
