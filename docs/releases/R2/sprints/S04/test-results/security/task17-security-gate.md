# Security gate, Task 17 (sri-hashes)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  9 passed (9) (vitest exit 0; log `jest/task17-sri-hashes.log`) |
| Control check | a file of another origin needs its written hash (sha256, sha384 or sha512) or it is refused; the list starts empty; a changed file does not match; look-alike addresses refused; @owasp A08 AC-SEC-PLT-52 in the class block |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
