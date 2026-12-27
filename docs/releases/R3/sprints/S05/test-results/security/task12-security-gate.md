# Security gate, Task 12 (neutral-answer-policy)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  15 passed (15) (vitest exit 0; log `jest/task12-neutral-answer-policy.log`; red run before the code in `jest/task12-neutral-answer-policy-red.log`) |
| Control check | sign-in and reset requests limited; the answer, the 429 body and the time are the same for a known and an unknown account; no e-mail address in a cache key; fails closed; @owasp A07 AC-SEC-PLT-42 in the class block |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (3 in the whole project, all in skeletons not yet built) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built SQL and eval |
