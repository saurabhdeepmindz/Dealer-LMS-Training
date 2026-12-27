# Security gate, Task 3 (profile-language-dto)

| Check | Result |
|---|---|
| Unit tests of the card | Tests  5 passed (5) (log `jest/task3-profile-language-dto.log`, red run first in `jest/task3-profile-language-dto-red.log`) |
| Control check | the story has no security criterion (`sec_none`); platform controls reused: see the task text |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) | 0 error(s) in the whole project |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake); hand check of shell calls, string-built SQL and eval: none |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files done |
