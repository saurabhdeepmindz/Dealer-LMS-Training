# Security gate · tasks 16 to 21 (merge of proposal C)

29 Dec 2026.

| Check | Result |
|---|---|
| Integration tests on PostgreSQL as `dealer_app` | 228 of 228 |
| Unit and end-to-end tests | 3,716 of 3,716; 1 of 1 |
| Lint, structure, types, database check | pass |
| Stack gate | 56 known failures, 0 new |
| `npm audit --omit=dev` | 0 (`audit-merge-C.log`) |
| Semgrep `p/default`, `p/secrets` on `libs`, `apps`, `tests/integration`, `config` | 7 findings, none real (`semgrep-merge-C.log`, table below) |
| gitleaks | not run: not installed on this machine |
| A01 tenant isolation | every repository call bound to a tenant or refused; with the binding removed 10 of 12 service tests fail |
| A03 injection | no value is put into SQL text by the new code |

## Semgrep findings

The earlier merges scanned only the changed files. This one scanned whole folders. The same 7 findings are on `main` before this merge, in files it does not change.

| Finding | Place | Judgement |
|---|---|---|
| Pattern built from a variable | `answer-recording.service.ts:105` | the word is escaped first and the pattern has no nested repetition |
| Pattern built from a variable | `serial-number.service.ts:40` | prefix and digit count are checked against a strict form first |
| Pattern built from a variable | `search-term.util.spec.ts:28` | test helper |
| Unknown value with a script tag | `certificate-renderer.service.spec.ts:44` | hostile input of a test |
| JWT token | `log-masker.service.spec.ts:76` | made-up value that the masker must hide |
| Password in a URI | `startup-check.service.spec.ts:31` | made-up value of a test |
| GCM tag length not given | `field-cipher.service.ts:64` | the tag passed is always the last 16 bytes of a body longer than 16, so a shorter tag cannot reach it; giving `authTagLength` would be hardening only |

None is recorded in the defect register.

One file is scanned only in part: Semgrep cannot read one pattern in `notice-text-cleaner.service.ts:14`.

## Callers with no tenant in context, searched again

Searched: outbox effect and dead-letter registrations, timer, event, queue and start-up hooks, jobs, processors, commands, guards and detached promises. The only effect registered with the dispatcher is `sms.send-code`; its dead-letter handler now sets the tenant. The timers are call time limits and reach no repository. No further service or contract change is needed. Public sign-in routes and `TenantOpenGuard` remain in DEF-PLT-005.

Open: nothing registers the tenant interceptor yet and no module builds the repositories (DEF-PLT-001, DEF-PLT-005, sprint S20.2). Wiring must pass `TransactionHelper` to `AuditWriter`.
