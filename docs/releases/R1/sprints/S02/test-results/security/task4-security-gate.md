# Security gate, Task 4 (DatabaseTlsConfig)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  6 passed (6) (vitest exit 0; log `jest/task4-database-tls.log`) |
| Control check | secure transport on for the database in test, staging and production (checked certificate, TLS 1.2 up); off only for local; the spec scans that the check is never turned off |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
