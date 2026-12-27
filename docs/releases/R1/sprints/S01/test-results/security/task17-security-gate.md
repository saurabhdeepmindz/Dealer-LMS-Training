# Security gate, Task 17 (incident-walkthrough)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  17 passed (17) (vitest exit 0; log `jest/task17-incident-walkthrough.log`) |
| Control check | walk-through record: scenario from the alarm, every plan step walked with a result (spec compares row count with the plan), 3 findings with owner role and due, sign-off lines (pending); document hygiene checked |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |

## Story US-PLT01-013 security tests (all real, all green)

| Test | Result | Evidence |
|---|---|---|
| TC-PLT01-013-S01 repeated failures counted by SecurityEventEmitter, alarm threshold, alert to the owner channels | pass | `plt01-013-S01-S03-green.log` |
| TC-PLT01-013-S02 one log group, 90 days, write-only for services, deny of delete/retention/key changes | pass | same |
| TC-PLT01-013-S03 incident plan and walk-through record present with owner, steps, contacts, evidence | pass | same |

`terraform validate` and `terraform plan` were NOT run: no Terraform binary is available. S01 and S02 assert the settings by reading the files. Sign-off lines of the walk-through record are pending (the team must hold it again with the owner and deputy, finding F-3).
