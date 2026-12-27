# Security gate, Task 18 (check-sri)

| Check | Result |
|---|---|
| Unit and security tests of the card (front end, `npm run test:unit`) | Tests  17 passed (17) (vitest exit 0; log `jest/task18-check-sri.log`) |
| Control check | outside script or style without a hash and the cross-origin setting, a script made by code and a style imported from another origin are findings; the report names the file and the problem, not the line; the front end holds none; the four S tests of the story are real and green (security/plt01-003-S01-S04-green.log); @owasp A08 AC-SEC-PLT-52 in the class block |
| `npm audit --omit=dev` (front end) | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (0 in the whole front end) |
| Lint (`eslint`) on the card's files | exit 0  |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
