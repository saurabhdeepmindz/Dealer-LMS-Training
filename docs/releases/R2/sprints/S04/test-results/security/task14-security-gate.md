# Security gate, Task 14 (proxy)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  17 passed (17) (vitest exit 0; log `jest/task14-proxy.log`) |
| Control check | nonce per response; a write from an origin not on the list (including null, look-alikes, plain http and cross-site with no origin) refused with the standard 403 body; closed when the list is empty; the caller cannot choose the nonce |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (2 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
