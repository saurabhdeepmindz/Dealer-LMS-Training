# Security gate, Task 43 (code-page)

| Check | Result |
|---|---|
| Tests of the card | Tests  36 passed (36) (log `jest/task43-code-page.log`; red run before the code in `jest/task43-code-page-red.log`); whole front-end suite: Test Files  49 passed (49), Tests  543 passed (543) |
| Control check | each code state shows only its fixed text; no code, account or server text is shown |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (front end `tsc --noEmit`) on the card's files | 0 error(s) in the card's files (4 in the whole front end, all in copied skeletons not yet built) |
| Structure check (`lint:structure`) | front end: Structure check: PASS; back end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits |
| Secrets scan | no secret, shell call, eval or raw-HTML property in the card's files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |
