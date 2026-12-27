# Security gate, Task 27 (document-signer)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  14 passed (14) (vitest exit 0; log `jest/task27-document-signer.log`) |
| Control check | the signature covers the fingerprint, tenant, document, signer, time and key name as JSON in a fixed order; one changed byte or fact, a rewritten fingerprint, an odd record or an unreadable key all give false and never throw; the document is not copied into the record |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (3 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
