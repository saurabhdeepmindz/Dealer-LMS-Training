# Security gate, Task 14 (stage-unlock-policy)

| Check | Result |
|---|---|
| Tests of the card | Test Files 1 passed (1); Tests 19 passed (19) (log `jest/task14-stage-unlock-policy.log`; red run before the code in `jest/task14-stage-unlock-policy-red.log`) |
| Control check | S01 passes (A01, AC-SEC-CUS-05-03): a locked stage is refused on a direct call with the same 403 as a missing stage and a refusal entry is written (real AuditWriter over the in-memory trail); S03 passes (A04, AC-SEC-CUS-05-06): a failed, empty, badly shaped or slow lookup refuses through the real FailClosedRunner and no stage is shown as open |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`, BE) | 0 error(s) in the whole back end |
| Structure check (`lint:structure`) | back end: Structure check: PASS; front end: Structure check: PASS |
| Size limits (250 lines a class, 30 a method) | within the limits (no file over 250 lines; methods read by hand) |
| Secrets scan | no secret, shell call, eval, raw-HTML property or string-built query in the card's files (pattern scan and a read of the files; the only text put into a query is the constant column list, every value is a binding; test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38); hand check of the card's files for shell calls, string-built queries and raw markup done |

Gate result: OK
