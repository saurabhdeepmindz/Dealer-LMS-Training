# Security gate, Task 27 (WafRules)

| Check | Result |
|---|---|
| Unit and security tests of the card |       Tests  9 passed (9) (vitest exit 0; log `jest/task27-waf-rules.log`) |
| Control check | edge web ACL: allow by default, block an address past the rate limit (setting, floor 100, window 60/120/300/600), attached to the load balancer by variable, no ARN/address/secret in file; terraform validate/plan NOT run (no binary) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |

## Story US-PLT01-007 security tests (all real, all green)

| Test | Result | Evidence |
|---|---|---|
| TC-PLT01-007-S01 rate past the limit refused 429 with standard body and headers; page size above maximum refused 422 naming the field; edge rule read from waf-rules.tf | pass | `plt01-007-S01-S02-green.log` |
| TC-PLT01-007-S02 a check that throws, rejects, never answers or returns nothing is refused 403 (CheckFailedException), never reaches the route; one counted security-event line each, no cause; a failing cache refuses the guard | pass | same |

`terraform validate` and `terraform plan` were NOT run: no Terraform binary is available; the .tf spec reads the file and asserts the settings. The Redis client package is not installed: the adapter is tested with an in-memory fake (decision 24).
