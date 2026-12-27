# Security gate, Task 9 (EncryptionBaseline)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task9-encryption.log`) |
| Control check | one KMS key with rotation; file bucket encrypted with that key (aws:kms, not the provider default), versioned and closed to the public; backup vault with the same key; key handed to the database definition by an output; no key or ARN in the file; terraform validate/plan not run |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
