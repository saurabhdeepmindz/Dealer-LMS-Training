# Security gate, Task 15 (output-encoder)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  14 passed (14) (vitest exit 0; log `jest/task15-output-encoder.log`) |
| Control check | React escapes the text; no markup prop and no children; hidden direction and control characters removed; only a small set of elements; @owasp A03 AC-SEC-PLT-15 in the class block |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (1 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
