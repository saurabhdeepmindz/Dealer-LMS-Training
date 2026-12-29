# Closing regression · Sprint S20.1 · 29 Dec 2026

The whole set was run twice on branch `sprint/S20.1-close`. Both runs passed.

| Set | Baseline (task 1) | Run 1 | Run 2 |
|---|---|---|---|
| Back-end unit tests | 3,826 | 3,724 | 3,724 |
| Back-end end-to-end | 1 | 1 | 1 |
| Integration tests on PostgreSQL | none | 228 | 228 |
| Front-end unit tests | 1,329 | 1,329 | 1,329 |
| Browser checks | 55 | 55 | 55 |
| Front-end production build | not part of the baseline | built | built |

**Why the back-end unit count is lower than the baseline.** 131 repository cases and 1 security case moved to the integration suite with the same names (proposal C, condition C2). The rest of the difference is cases added in this sprint.

Migrations run up and down in the integration suite, on empty databases.

## Stack check

`check_stack.py --manifests`: **FAIL**, as expected (`check-stack-manifests.log`). The source rules have 56 known failures and no new one:

| Defect | Failures | Sprint |
|---|---|---|
| DEF-CUS-036 (state libraries in the front end) | 37 | S20.3 |
| DEF-PLT-001 (no app can start) | 7 | S20.2 |
| DEF-PLT-003 | 6 | later in R10.5 |
| DEF-CUS-038 | 4 | later in R10.5 |
| DEF-CUS-037 | 1 | later in R10.5 |
| DEF-PLT-002 (outbox repository; its contract takes the `SqlRunner` handle) | 1 | needs a contract change |

The log also lists packages of the HLD that are not installed yet.

## Apps started

None. No app can start until S20.2 (DEF-PLT-001).
