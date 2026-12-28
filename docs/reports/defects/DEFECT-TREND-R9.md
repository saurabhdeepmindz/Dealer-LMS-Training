# Defect trend up to R9 - Defect trend up to R9

Written by `defect_trend.py` from `DEFECT-REGISTER.csv`. Do not edit by hand.

## Found per release

| Release | S1 | S2 | S3 | S4 | Total |
|---|---|---|---|---|---|
| R4 | 1 | 3 | 7 | 8 | 19 |
| R5 | 0 | 0 | 3 | 2 | 5 |
| R6 | 0 | 1 | 1 | 0 | 2 |
| R8 | 0 | 0 | 1 | 0 | 1 |
| R9 | 0 | 0 | 0 | 1 | 1 |

Total up to R9: **28**. Open now: **2**.

## By root cause category

| Category | Count |
|---|---|
| (not set) | 24 |
| Coding | 6 |
| UX or HF | 3 |
| Design | 1 |

## By escape point (the check that should have caught it)

| Escape point | Count |
|---|---|
| (not set) | 24 |
| UX comparison (not run) | 7 |
| regression (the production build was never run) | 1 |
| LLD (nothing said how the look survives a page change) | 1 |
| unit test | 1 |

## Prevention actions and whether they work

A prevention action (PA) works when no defect of its root cause category has been found in a release **after** the release in which the PA was built. A PA that is not built yet is not measured.

| PA | Defects it covers | Category | Status | Built in | Defects of the category since | Result |
|---|---|---|---|---|---|---|
| PA-01 | DEF-CUS-001 | Coding | Planned | - | - | not built yet: not measured |
| PA-02 | DEF-CUS-002, DEF-CUS-003, DEF-CUS-004, DEF-CUS-005, DEF-CUS-006, DEF-CUS-007, DEF-CUS-008, DEF-CUS-009, DEF-CUS-010 | Coding | Planned | - | - | not built yet: not measured |

## Verdict

Defects found in R9: 1; in R8: 1. The trend is **flat**. Read the prevention table for the reason.
