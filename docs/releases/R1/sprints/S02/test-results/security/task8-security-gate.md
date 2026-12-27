# Security gate, Task 8 (TlsBaseline)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task8-edge-tls.log`) |
| Control check | port 80 only redirects (HTTP_301) to HTTPS; the HTTPS listener takes a TLS 1.2-or-higher policy only; no certificate or address in the file; terraform validate/plan not run (no binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
