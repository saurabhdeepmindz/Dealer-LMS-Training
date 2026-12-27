# Security gate, Task 21 (FailClosedRunner)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  10 passed (10) (vitest exit 0; log `jest/task21-fail-closed-runner.log`) |
| Control check | throw (sync or async), time-out and empty result all refuse; outcome carries no message/stack/cause; one security-event line (kind, tenant, route); refusal stands if the event writer fails; S02 unit part passes (OWASP A04 AC-SEC-PLT-24, @owasp in class block); S02 full test is filled after Task 27 |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
