# Security gate · tasks 13 to 15 (merge of proposals A and B)

29 Dec 2026.

| Check | Result |
|---|---|
| Semgrep `p/default`, `p/secrets` on the changed files | 0 findings (`semgrep-merge-AB.log`) |
| `npm audit --omit=dev` | 0 (`audit-merge-AB.log`); with development packages the 5 of DEF-PLT-004 remain |
| A01 tenant isolation | every table forced, as `dealer_app`; jobs role limited to two tables; composite reference on `certificate_file` |
| A02 transport | TLS 1.2 or higher with a checked certificate outside `local` |
| A03 injection | no value is put into SQL text by the new code |
| A05 settings | from the environment; a missing one is refused by name, without its value; no password in any committed file |

Open: nothing registers the tenant interceptor yet (DEF-PLT-001, sprint S20.2), and no repository uses the connection until proposal C is merged.
