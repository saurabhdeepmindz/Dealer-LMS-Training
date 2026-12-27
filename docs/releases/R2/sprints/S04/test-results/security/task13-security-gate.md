# Security gate, Task 13 (security-header-set)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  8 passed (8) (vitest exit 0; log `jest/task13-security-header-set.log`) |
| Control check | content policy with a nonce per response (no unsafe keyword, no star), nosniff, frame protection, referrer and transport policy; loose sources and weak nonces refused |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (4 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
