# Security gate, Task 30 (BranchRulesCheck)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task30-branch-rules.log`) |
| Control check | main line protected, pull request and at least one reviewer, author cannot approve own change, no force push or delete, runners isolated, pipeline secrets in the secret service, release image built by the pipeline; a missing or wrong-typed setting is a finding |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
