# Security gate, Task 26 (threat-note-check)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  15 passed (15) (vitest exit 0; log `jest/task26-threat-note-check.log`) |
| Control check | S01 S02 S03 of the story real: only allowed steps, repeat has one effect, threat note complete and checked; check refuses template placeholders (S03) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | 0 error(s) in the card's files (70 in the whole project) |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
