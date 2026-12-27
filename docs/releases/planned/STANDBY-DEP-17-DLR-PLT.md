# STANDBY DEP-17: Hand-overs between DLR (Dealer dashboard) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module DLR and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-17 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: DLR (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 3 (0 with a named IT journey, 0 gap, 0 waiting for a later phase or an unwritten epic, 3 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-DLR-01, EPIC-PLT-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-150 | EPIC-DLR-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-151 | EPIC-DLR-01 | EPIC-PLT-01 | Role guard, tenant and dealer filter, export and file rules, audit | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-163 | EPIC-DLR-01 | Audit log and export files (EPIC-PLT-01) | Reads, exports, handled marks and pass-ons are recorded. | INTERNAL-CONFIRMED | platform control, proved by S tests |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

## Work

1. Task 0 baseline: the whole suites of DLR and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in DLR or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
